import { readdir, readFile } from 'fs/promises';
import path from 'path';

import { SitecoreFormsSnapshot } from './types/form-snapshot';
import { writeFormComponent } from './generator/component-writer';

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/**
 * Checks whether the parsed JSON is a supported form snapshot.
 */
const isSitecoreFormsSnapshot = (value: unknown): value is SitecoreFormsSnapshot => {
  return (
    isRecord(value) &&
    value.schemaVersion === 1 &&
    isRecord(value.form) &&
    typeof value.form.itemId === 'string' &&
    typeof value.form.name === 'string' &&
    Array.isArray(value.elements)
  );
};

/**
 * Finds a captured Sitecore Form snapshot using its form name.
 */
const findFormSnapshot = async (formName: string): Promise<SitecoreFormsSnapshot> => {
  const capturedDataDirectory = path.resolve(process.cwd(), 'sitecore', 'forms', 'captured-data');

  const files = await readdir(capturedDataDirectory);

  const jsonFiles = files.filter((file) => file.toLowerCase().endsWith('.json'));

  const matchingSnapshots: SitecoreFormsSnapshot[] = [];

  for (const file of jsonFiles) {
    const filePath = path.join(capturedDataDirectory, file);

    const content = await readFile(filePath, 'utf8');
    const parsed: unknown = JSON.parse(content);

    if (!isSitecoreFormsSnapshot(parsed)) {
      throw new Error(`Invalid or unsupported form snapshot: ${file}`);
    }

    if (parsed.form.name.trim().toLowerCase() === formName.trim().toLowerCase()) {
      matchingSnapshots.push(parsed);
    }
  }

  if (matchingSnapshots.length === 0) {
    throw new Error(`No captured Sitecore Form found with the name "${formName}".`);
  }

  if (matchingSnapshots.length > 1) {
    const matchingIds = matchingSnapshots.map((snapshot) => snapshot.form.itemId).join(', ');

    throw new Error(`Multiple forms named "${formName}" were found. Matching IDs: ${matchingIds}`);
  }

  return matchingSnapshots[0];
};

const run = async (): Promise<void> => {
  const formNameArgument = process.argv[2];
  const componentPathArgument = process.argv[3];

  if (!formNameArgument || !componentPathArgument) {
    throw new Error('Usage: generate-form-component.ts "<form-name>" <component-path>');
  }

  // Find the snapshot using the Sitecore Form name.
  const snapshot = await findFormSnapshot(formNameArgument);

  // Resolve the explicitly selected destination component.
  const componentPath = path.resolve(process.cwd(), componentPathArgument);

  if (path.extname(componentPath).toLowerCase() !== '.tsx') {
    throw new Error('The destination component must be a .tsx file.');
  }

  console.log(`\nGenerating React component: ${snapshot.form.name}`);
  console.log(`Sitecore Form ID: ${snapshot.form.itemId}`);
  console.log(`Destination: ${componentPathArgument}`);

  const result = await writeFormComponent(snapshot, componentPath);

  if (result.changed) {
    console.log('\nComponent successfully generated!');
  } else {
    console.log('\nNo changes detected. Component was not rewritten.');
  }

  result.warnings.forEach((warning) => {
    console.warn(`[Warning] ${warning}`);
  });
};

run().catch((error: unknown) => {
  console.error('\nSitecore Forms Generator failed:', error);
  process.exitCode = 1;
});
