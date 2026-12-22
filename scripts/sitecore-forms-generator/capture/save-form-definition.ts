import { mkdir, readFile, writeFile } from 'fs/promises';

import path from 'path';

import { SitecoreFormsSnapshot } from '../types/form-snapshot';

export type SaveFormDefinitionStatus = 'created' | 'updated' | 'unchanged';

export interface SaveFormDefinitionResult {
  status: SaveFormDefinitionStatus;
  filePath: string;
}

/**
 * Converts a Sitecore Form item ID into a safe filename.
 *
 * Braces are removed because Sitecore IDs may sometimes
 * be represented with braces.
 */
const getSnapshotFileName = (itemId: string): string => {
  const normalizedId = itemId.replace(/[{}]/g, '').toLowerCase();

  const guidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

  if (!guidPattern.test(normalizedId)) {
    throw new Error(`Invalid Sitecore Form item ID: ${itemId}`);
  }

  return `${normalizedId}.json`;
};

/**
 * Saves a Sitecore Form snapshot as a JSON file.
 *
 * By default, snapshots are stored in:
 * sitecore/forms/captured-data/
 *
 * An optional directory can be supplied for testing.
 */
export const saveFormDefinition = async (
  snapshot: SitecoreFormsSnapshot,
  outputDirectory = path.resolve(process.cwd(), 'sitecore', 'forms', 'captured-data')
): Promise<SaveFormDefinitionResult> => {
  const fileName = getSnapshotFileName(snapshot.form.itemId);
  const filePath = path.join(outputDirectory, fileName);

  // Ensure the output directory exists.
  await mkdir(outputDirectory, { recursive: true });

  // Serialize the snapshot with readable formatting.
  const serializedSnapshot = `${JSON.stringify(snapshot, null, 2)}\n`;

  let existingContent: string | undefined;

  try {
    existingContent = await readFile(filePath, 'utf-8');
  } catch (error) {
    // A missing snapshot is expected when creating a new file.
    const isMissingFile = error instanceof Error && 'code' in error && error.code === 'ENOENT';

    if (!isMissingFile) {
      throw error;
    }
  }

  // Avoid writing the file when its content hasn't changed.
  if (existingContent === serializedSnapshot) {
    return {
      status: 'unchanged',
      filePath,
    };
  }

  // Write the new or updated snapshot.
  await writeFile(filePath, serializedSnapshot, 'utf8');

  return {
    status: existingContent === undefined ? 'created' : 'updated',
    filePath,
  };
};
