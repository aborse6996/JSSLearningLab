import { SitecoreFormsSnapshot } from '../types/form-snapshot';

import { extractRenderingRegion, replaceRenderingRegion, replaceFormHelpersRegion } from './rendering-region';

import { mergeComponentElements } from './component-merger';

import { generateElementContent } from './element-template-generator';

import { generateFormHelpers } from './form-helpers-generator';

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
  snapshot: SitecoreFormsSnapshot
): FormRenderingGenerationResult => {
  // Validate the snapshot version.
  if (snapshot.schemaVersion !== 1) {
    throw new Error(`Unsupported snapshot schema version: ${snapshot.schemaVersion}`);
  }

  // Generate the reusable form helpers.
  const formHelpers = generateFormHelpers();

  // Replace the content inside the form helpers region.
  const sourceWithHelpers = replaceFormHelpersRegion(
    componentSource,
    formHelpers
  );

  // Extract the existing generator-managed region.
  const existingRegion = extractRenderingRegion(sourceWithHelpers);

  // Merge the current Sitecore elements with existing JSX blocks.
  const mergeResult = mergeComponentElements(
    existingRegion.content,
    snapshot.elements,
    generateElementContent
  );

  // Replace only the content between the rendering markers.
  const updatedSource = replaceRenderingRegion(sourceWithHelpers, mergeResult.content);

  return {
    source: updatedSource,
    renderingContent: mergeResult.content,
    warnings: mergeResult.warnings,
  };
};
