import { readdir, readFile, writeFile, access } from 'fs/promises';
import path from 'path';

import { createInterface } from 'readline/promises';
import { stdin, stdout } from 'process';

import { SitecoreFormsSnapshot } from './types/form-snapshot';
import { writeFormComponent } from './generator/component-writer';
import { generateComponentTemplate } from './generator/component-template-generator';

const STATE_MANAGEMENT_ENABLED_MARKER = '/* @sitecore-state-management:enabled */';

const STATE_MANAGEMENT_DISABLED_MARKER = '/* @sitecore-state-management:disabled */';

const STATE_MANAGEMENT_REGION_START = '/* @sitecore-form-state:start */';

const FORM_CONFIG_REGION_START = '/* @sitecore-form-config:start */';

const FORM_CONFIG_REGION_END = '/* @sitecore-form-config:end */';

/**
 * Checks whether the form configuration region exists and is valid.
 */
const validateFormConfigRegion = (componentContent: string): void => {
  const startIndex = componentContent.indexOf(FORM_CONFIG_REGION_START);
  const endIndex = componentContent.indexOf(FORM_CONFIG_REGION_END);

  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(
      'The form configuration region is missing or invalid. ' +
        'Please add the @sitecore-form-config:start and @sitecore-form-config:end markers.'
    );
  }
};

/**
 * Checks whether the destination component file exists.
 */
const fileExists = async (filePath: string): Promise<boolean> => {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return false;
    }

    throw error;
  }
};

/**
 * Asks whether the existing component should be reset.
 */
const askToResetComponent = async (): Promise<boolean> => {
  const readline = createInterface({
    input: stdin,
    output: stdout,
  });

  try {
    const answer = await readline.question(
      '\nThe destination component already exists. Would you like to reset it and start with the basic structure? (y/n): '
    );

    const choice = answer.trim().toLowerCase();

    if (choice === 'y') {
      return true;
    }

    if (choice === 'n') {
      return false;
    }

    throw new Error('Invalid choice. Please enter "y" or "n".');
  } finally {
    readline.close();
  }
};

/**
 * Asks whether React state management should be enabled.
 */
const askForStateManagement = async (): Promise<boolean> => {
  const readline = createInterface({
    input: stdin,
    output: stdout,
  });

  try {
    const answer = await readline.question(
      '\nWould you like to enable React state management for this form? (y/n): '
    );

    const choice = answer.trim().toLowerCase();

    if (choice === 'y') {
      return true;
    }

    if (choice === 'n') {
      return false;
    }

    throw new Error('Invalid choice. Please enter "y" or "n".');
  } finally {
    readline.close();
  }
};

type StateManagementSetting = 'enabled' | 'disabled' | null;

/**
 * Detects the current state-management configuration.
 */
const getStateManagementSetting = (componentContent: string): StateManagementSetting => {
  const isEnabled = componentContent.includes(STATE_MANAGEMENT_ENABLED_MARKER);
  const isDisabled = componentContent.includes(STATE_MANAGEMENT_DISABLED_MARKER);

  if (isEnabled && isDisabled) {
    throw new Error('Conflicting state-management configuration markers were found.');
  }

  if (isEnabled) return 'enabled';

  if (isDisabled) return 'disabled';

  return null;
};

/**
 * Checks whether the generated state-management region exists.
 */
const hasStateManagementRegion = (componentContent: string): boolean => {
  return componentContent.includes(STATE_MANAGEMENT_REGION_START);
};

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

  // Check whether the destination component already exists.
  const componentExists = await fileExists(componentPath);

  let sourceOverride: string | undefined;

  if (componentExists) {
    const shouldResetComponent = await askToResetComponent();

    if (shouldResetComponent) {
      const componentName = path.basename(componentPath, path.extname(componentPath));

      // Generate a fresh component structure.
      sourceOverride = generateComponentTemplate(componentName);
    }
  }

  // Read the existing component for the state-management detection.
  const componentContent = sourceOverride ?? (await readFile(componentPath, 'utf8'));

  const existingSetting = getStateManagementSetting(componentContent);
  const stateManagementRegionExists = hasStateManagementRegion(componentContent);

  // Validate the form configuration region before state-management detection.
  validateFormConfigRegion(componentContent);

  // Configuration says enabled, but the generated state region is missing.
  if (existingSetting === 'enabled' && !stateManagementRegionExists) {
    const updatedContent = componentContent.replace(
      STATE_MANAGEMENT_ENABLED_MARKER,
      STATE_MANAGEMENT_DISABLED_MARKER
    );

    await writeFile(componentPath, updatedContent, 'utf-8');

    throw new Error(
      'State management is configured as enabled, but its generated region is missing. ' +
        'The configuration has been changed back to disabled. ' +
        'Use --enable-state-management to enable it correctly.'
    );
  }

  // Configuration says disabled, but the generated state region exists.
  if (existingSetting === 'disabled' && stateManagementRegionExists) {
    throw new Error(
      'State management configuration mismatch: it is disabled, but the generated state region exists. ' +
        'No files have been modified.'
    );
  }

  let stateManagementSetting: 'enabled' | 'disabled';

  if (existingSetting !== null) {
    stateManagementSetting = existingSetting;
  } else if (stateManagementRegionExists) {
    // No configuration marker, but the state-management region exists.
    stateManagementSetting = 'enabled';
  } else {
    // Neither configuration nor state-management region exists.
    const enableStateManagement = await askForStateManagement();

    stateManagementSetting = enableStateManagement ? 'enabled' : 'disabled';
  }

  console.log(`\nState management: ${stateManagementSetting}`);

  console.log(`\nGenerating React component: ${snapshot.form.name}`);
  console.log(`Sitecore Form ID: ${snapshot.form.itemId}`);
  console.log(`Destination: ${componentPathArgument}`);

  const result = await writeFormComponent(
    snapshot,
    componentPath,
    stateManagementSetting,
    sourceOverride
  );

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
