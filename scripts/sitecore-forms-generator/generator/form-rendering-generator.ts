import { SitecoreFormsSnapshot } from '../types/form-snapshot';

import {
  extractRenderingRegion,
  replaceRenderingRegion,
  replaceFormHelpersRegion,
  replaceFormConfigRegion,
  upsertFormStateRegion,
} from './rendering-region';

import { mergeComponentElements } from './component-merger';

import { generateElementContent } from './element-template-generator';

import { generateFormHelpers } from './form-helpers-generator';

import { generateFormState } from './form-state-generator';

export interface FormRenderingGenerationResult {
  source: string;
  renderingContent: string;
  warnings: string[];
}

/**
 * Generates the Sitecore element rendering region
 * inside an existing React component.
 *
 * Only the content between the Sitecore elements markers
 * is modified.
 *
 * This function does not write any files.
 */
export const generateFormRendering = (
  componentSource: string,
  snapshot: SitecoreFormsSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): FormRenderingGenerationResult => {
  // Validate the snapshot version.
  if (snapshot.schemaVersion !== 1) {
    throw new Error(`Unsupported snapshot schema version: ${snapshot.schemaVersion}`);
  }

  // Generate the state-management configuration marker.
  const stateManagementMarker =
    stateManagementSetting === 'enabled'
      ? '/* @sitecore-state-management:enabled */'
      : '/* @sitecore-state-management:disabled */';

  // Replace the content inside the form configuration region.
  const sourceWithConfig = replaceFormConfigRegion(componentSource, `\n${stateManagementMarker}\n`);

  // Generate the reusable form helpers.
  const formHelpers = generateFormHelpers();

  // Replace the content inside the form helpers region.
  const sourceWithHelpers = replaceFormHelpersRegion(sourceWithConfig, formHelpers);

  // Generate the state-management implementation when enabled.
  let sourceWithState = sourceWithHelpers;

  if (stateManagementSetting === 'enabled') {
    const formState = generateFormState();

    sourceWithState = upsertFormStateRegion(sourceWithHelpers, formState);
  }

  // Extract the existing generator-managed region.
  const existingRegion = extractRenderingRegion(sourceWithState);

  // Merge the current Sitecore elements with existing JSX blocks.
  const mergeResult = mergeComponentElements(
    existingRegion.content,
    snapshot.elements,
    (element, childrenContent) =>
      generateElementContent(element, childrenContent, stateManagementSetting)
  );

  // Replace only the content between the rendering markers.
  const updatedSource = replaceRenderingRegion(sourceWithState, mergeResult.content);

  return {
    source: updatedSource,
    renderingContent: mergeResult.content,
    warnings: mergeResult.warnings,
  };
};
