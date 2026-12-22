import { findFormRenderings } from './find-form-renderings';
import { extractFormDefinition } from './extract-form-definition';
import { sanitizeFormDefinition } from './sanitize-form-definition';
import { saveFormDefinition, SaveFormDefinitionStatus } from './save-form-definition';

type UnknownRecord = Record<string, unknown>;

/**
 * Result of capturing an individual Sitecore Form.
 */
export interface CapturedSitecoreFormResult {
  formItemId: string;
  formName: string;
  status: SaveFormDefinitionStatus;
  filePath: string;
}

/**
 * Checks whether a value is a non-null object.
 */
const isRecord = (value: unknown): value is UnknownRecord => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/**
 * Captures all Sitecore Forms found in Layout Service data.
 *
 * Workflow:
 * 1. Find Form renderings.
 * 2. Extract their definitions.
 * 3. Sanitize the definitions.
 * 4. Save their snapshots.
 *
 * An optional output directory is provided for testing.
 */
export const captureSitecoreForms = async (
  layoutData: unknown,
  outputDirectory?: string
): Promise<CapturedSitecoreFormResult[]> => {
  // Locate the Sitecore route inside Layout Service data.
  if (!isRecord(layoutData) || !isRecord(layoutData.sitecore)) {
    return [];
  }

  const route = layoutData.sitecore.route;

  if (!isRecord(route)) {
    return [];
  }

  // Find all Form renderings on the current page.
  const renderings = findFormRenderings(route);

  const results: CapturedSitecoreFormResult[] = [];

  // Avoid processing the same Sitecore Form more than once
  // when it appears in multiple rendering instances.
  const processedFormIds = new Set<string>();

  for (const rendering of renderings) {
    // Extract the Form definition.
    const extractedSnapshot = extractFormDefinition(rendering);

    const formItemId = extractedSnapshot.form.itemId;

    if (processedFormIds.has(formItemId)) {
      continue;
    }

    processedFormIds.add(formItemId);

    // Remove transient runtime information.
    const sanitizedSnapshot = sanitizeFormDefinition(extractedSnapshot);

    // Save the snapshot.
    const saveResult = await saveFormDefinition(sanitizedSnapshot, outputDirectory);

    results.push({
      formItemId,
      formName: sanitizedSnapshot.form.name,
      status: saveResult.status,
      filePath: saveResult.filePath,
    });
  }

  return results;
};
