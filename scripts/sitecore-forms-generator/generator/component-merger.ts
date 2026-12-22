import { SitecoreFormElementSnapshot } from '../types/form-snapshot';
import { SitecoreElementBlock, parseElementBlocks } from './element-block-manager';

const PRESERVE_MARKER = '{/* @sitecore-preserve */}';

const escapeMarkerValue = (value: string): string => {
  const serialized = JSON.stringify(value) ?? '""';

  return serialized.slice(1, -1).replace(/\*\//g, '*\\/');
};

const ELEMENT_START_MARKER = (id: string, name: string) =>
  `{/* @sitecore-element:start id="${id}" name="${escapeMarkerValue(name)}" */}`;

const ELEMENT_END_MARKER = (id: string) => `{/* @sitecore-element:end id="${id}" */}`;

/**
 * Generates the JSX inside an individual element block.
 *
 * The merger supplies the already merged children content.
 * The eventual element-template generator will implement this function.
 */
export type ElementContentGenerator = (
  element: SitecoreFormElementSnapshot,
  childrenContent: string
) => string;

export interface ComponentMergeResult {
  content: string;
  warnings: string[];
}

/**
 * Normalizes element IDs for comparison.
 */
const normalizeId = (id: string): string => id.trim().toLowerCase();

/**
 * Validates that the incoming Sitecore snapshot has unique element IDs.
 *
 * Sitecore element IDs must be unique throughout the form,
 * including nested Sections.
 */
const validateElementIds = (elements: SitecoreFormElementSnapshot[]): void => {
  const encounteredIds = new Set<string>();

  const visit = (items: SitecoreFormElementSnapshot[]): void => {
    for (const element of items) {
      const normalizedId = normalizeId(element.itemId);

      if (!normalizedId) {
        throw new Error('Sitecore element is missing its item ID.');
      }

      if (encounteredIds.has(normalizedId)) {
        throw new Error(`Duplicate element ID in snapshot: ${element.itemId}`);
      }

      if (/["\r\n]/.test(element.itemId)) {
        throw new Error(`Invalid characters in element ID: ${element.itemId}`);
      }

      encounteredIds.add(normalizedId);

      visit(element.children ?? []);
    }
  };

  visit(elements);
};

/**
 * Returns the IDs of all protected descendants of an element block.
 */
const getProtectedDescendantIds = (block: SitecoreElementBlock): string[] => {
  const protectedIds: string[] = [];

  for (const child of block.children) {
    if (child.isProtected) {
      protectedIds.push(child.id);
    }

    protectedIds.push(...getProtectedDescendantIds(child));
  }

  return protectedIds;
};

/**
 * Creates a complete generated element block.
 *
 * Element markers are managed by the merger, not by individual templates.
 */
const createElementBlock = (elementId: string, elementName: string, content: string): string => {
  return [
    ELEMENT_START_MARKER(elementId, elementName),
    PRESERVE_MARKER,
    content,
    ELEMENT_END_MARKER(elementId),
  ].join('\n');
};

/**
 * Generates or preserves an individual Sitecore element.
 *
 * Existing unprotected elements are regenerated.
 * Protected elements are handled separately by their parent merger.
 */
const generateElementBlock = (
  element: SitecoreFormElementSnapshot,
  existingBlock: SitecoreElementBlock | undefined,
  generateElementContent: ElementContentGenerator,
  warnings: string[]
): string => {
  // Merge nested elements before generating the parent element.
  const childrenContent = mergeSiblingBlocks(
    existingBlock?.children ?? [],
    element.children ?? [],
    generateElementContent,
    warnings
  );

  const generatedContent = generateElementContent(element, childrenContent);

  return createElementBlock(element.itemId, element.name, generatedContent);
};

/**
 * Merges a collection of sibling elements.
 *
 * Protected existing blocks retain their original positions.
 * Other elements follow their current Sitecore snapshot order.
 */
const mergeSiblingBlocks = (
  existingBlocks: SitecoreElementBlock[],
  sitecoreElements: SitecoreFormElementSnapshot[],
  generateElementContent: ElementContentGenerator,
  warnings: string[]
): string => {
  const existingById = new Map<string, SitecoreElementBlock>();

  for (const block of existingBlocks) {
    existingById.set(normalizeId(block.id), block);
  }

  const desiredById = new Map<string, SitecoreFormElementSnapshot>();

  for (const element of sitecoreElements) {
    desiredById.set(normalizeId(element.itemId), element);
  }

  // Each protected block is pinned to its existing sibling position.
  const pinnedSlots = new Map<number, string>();
  const pinnedIds = new Set<string>();

  existingBlocks.forEach((block, index) => {
    const id = normalizeId(block.id);
    const matchingElement = desiredById.get(id);

    const protectedDescendants = getProtectedDescendantIds(block);

    // Preserve the complete block if:
    // 1. The element itself is protected, or
    // 2. It has been removed from Sitecore but contains protected children.
    const preserveBlock =
      block.isProtected || (!matchingElement && protectedDescendants.length > 0);

    if (!preserveBlock) {
      return;
    }

    pinnedSlots.set(index, block.source);
    pinnedIds.add(id);

    if (!matchingElement) {
      warnings.push(
        block.isProtected
          ? `Protected element "${block.id}" no longer exists in Sitecore. Its block was preserved.`
          : `Element "${
              block.id
            }" was removed but contains protected descendants: ${protectedDescendants.join(
              ', '
            )}. Its complete block was preserved.`
      );

      return;
    }

    if (block.isProtected) {
      const currentSitecoreIndex = sitecoreElements.findIndex(
        (element) => normalizeId(element.itemId) === id
      );

      if (currentSitecoreIndex !== index) {
        warnings.push(
          `Protected element "${block.id}" remains at its existing position instead of moving to Sitecore position ${currentSitecoreIndex}.`
        );
      }
    }
  });

  // Elements not protected are generated in the current Sitecore order.
  const elementsToGenerate = sitecoreElements.filter(
    (element) => !pinnedIds.has(normalizeId(element.itemId))
  );

  // Reserve the old positions of protected blocks.
  // Fill the remaining positions with current Sitecore elements.
  const slotCount = Math.max(existingBlocks.length, pinnedSlots.size + elementsToGenerate.length);

  const slots: Array<string | undefined> = new Array(slotCount);

  for (const [index, source] of pinnedSlots) {
    slots[index] = source;
  }

  let nextElementIndex = 0;

  for (let index = 0; index < slots.length; index++) {
    if (slots[index] !== undefined) {
      continue;
    }

    const element = elementsToGenerate[nextElementIndex++];

    if (!element) {
      continue;
    }

    const existingBlock = existingById.get(normalizeId(element.itemId));

    slots[index] = generateElementBlock(element, existingBlock, generateElementContent, warnings);
  }

  return slots.filter((source): source is string => source !== undefined).join('\n\n');
};

/**
 * Merges the latest Sitecore element structure with existing JSX blocks.
 *
 * Does not write any files.
 * Does not modify the original source or snapshot.
 */
export const mergeComponentElements = (
  existingContent: string,
  sitecoreElements: SitecoreFormElementSnapshot[],
  generateElementContent: ElementContentGenerator
): ComponentMergeResult => {
  validateElementIds(sitecoreElements);

  // Parse existing element blocks.
  const existingBlocks = parseElementBlocks(existingContent);

  const warnings: string[] = [];

  // Merge according to the latest Sitecore definition.
  const content = mergeSiblingBlocks(
    existingBlocks,
    sitecoreElements,
    generateElementContent,
    warnings
  );

  return {
    content,
    warnings,
  };
};
