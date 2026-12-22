const PRESERVE_MARKER = '{/* @sitecore-preserve */}';

const ELEMENT_MARKER_PATTERN =
  /\{\/\*\s*@sitecore-element:(start|end)\s+id="([^"]+)"(?:\s+name="((?:\\.|[^"\\])*)")?\s*\*\/\}/g;

/**
 * Represents one Sitecore element block in an existing TSX component.
 */
export interface SitecoreElementBlock {
  id: string;
  source: string;
  content: string;
  isProtected: boolean;
  children: SitecoreElementBlock[];
}

/**
 * Internal representation used while parsing nested blocks.
 */
interface MutableElementBlock extends SitecoreElementBlock {
  startIndex: number;
  contentStartIndex: number;
}

/**
 * Converts an internal block into its public representation.
 */
const toPublicBlock = (block: MutableElementBlock): SitecoreElementBlock => ({
  id: block.id,
  source: block.source,
  content: block.content,
  isProtected: block.isProtected,
  children: block.children.map((child) => toPublicBlock(child as MutableElementBlock)),
});

/**
 * Determines whether an element block contains the preserve marker.
 *
 * The preserve marker must be the first meaningful content
 * immediately following the opening element marker.
 */
const hasPreserveMarker = (content: string): boolean => {
  const contentWithoutLeadingWhitespace = content.trimStart();

  return contentWithoutLeadingWhitespace.startsWith(PRESERVE_MARKER);
};

/**
 * Parses Sitecore element blocks from the rendering region.
 *
 * Supports nested element blocks, such as fields inside Sections.
 * Preserves the original source of every block.
 *
 * Throws an error if:
 * - Element markers are incorrectly nested.
 * - An opening marker has no matching closing marker.
 * - A closing marker has no matching opening marker.
 * - An element ID occurs more than once.
 */
export const parseElementBlocks = (source: string): SitecoreElementBlock[] => {
  const rootBlocks: MutableElementBlock[] = [];
  const stack: MutableElementBlock[] = [];
  const encounteredIds = new Set<string>();

  // Create a fresh global RegExp for every parsing operation.
  const markerPattern = new RegExp(ELEMENT_MARKER_PATTERN.source, 'g');

  let match: RegExpExecArray | null;

  while ((match = markerPattern.exec(source)) !== null) {
    const markerType = match[1];
    const elementId = match[2].trim();
    const markerStart = match.index;
    const markerEnd = markerStart + match[0].length;

    if (!elementId) {
      throw new Error('Invalid Sitecore element marker: missing element ID.');
    }

    const normalizedId = elementId.toLowerCase();

    if (markerType === 'start') {
      if (encounteredIds.has(normalizedId)) {
        throw new Error(`Duplicate Sitecore element ID found: ${elementId}`);
      }

      encounteredIds.add(normalizedId);

      const block: MutableElementBlock = {
        id: elementId,
        source: '',
        content: '',
        isProtected: false,
        children: [],
        startIndex: markerStart,
        contentStartIndex: markerEnd,
      };

      // Add the block to its parent or to the root collection.
      const parent = stack[stack.length - 1];

      if (parent) {
        parent.children.push(block);
      } else {
        rootBlocks.push(block);
      }

      stack.push(block);

      continue;
    }

    // A closing marker must correspond to the most recent opening marker.
    const currentBlock = stack[stack.length - 1];

    if (!currentBlock) {
      throw new Error(`Unexpected closing marker for element ID: ${elementId}`);
    }

    if (currentBlock.id.toLowerCase() !== normalizedId) {
      throw new Error(
        `Mismatched element markers. Expected closing ID "${currentBlock.id}" but received "${elementId}".`
      );
    }

    // Extract the complete original element block.
    currentBlock.content = source.slice(currentBlock.contentStartIndex, markerStart);

    currentBlock.source = source.slice(currentBlock.startIndex, markerEnd);

    currentBlock.isProtected = hasPreserveMarker(currentBlock.content);

    stack.pop();
  }

  // Every opening marker must have a corresponding closing marker.
  if (stack.length > 0) {
    const unclosedBlock = stack[stack.length - 1];

    throw new Error(`Missing closing marker for Sitecore element: ${unclosedBlock.id}`);
  }

  return rootBlocks.map(toPublicBlock);
};
