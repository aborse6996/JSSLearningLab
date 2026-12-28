import { readFile, writeFile } from 'fs/promises';
import ts from 'typescript';

import { SitecoreFormsSnapshot } from '../types/form-snapshot';
import { generateFormRendering } from './form-rendering-generator';

export interface ComponentWriterResult {
  componentPath: string;
  changed: boolean;
  warnings: string[];
}

/**
 * Writes a generated Sitecore Form rendering into an existing
 * React component.
 *
 * Only the content inside the Sitecore elements region
 * can be modified.
 */
export const writeFormComponent = async (
  snapshot: SitecoreFormsSnapshot,
  componentPath: string,
  stateManagementSetting: 'enabled' | 'disabled',
  sourceOverride?: string
): Promise<ComponentWriterResult> => {
  // Read the actual existing component.
  const originalSource = await readFile(componentPath, 'utf8');

  // Use the replacement template when one was provided.
  const sourceToGenerate = sourceOverride ?? originalSource;

  // Generate the updated component in memory.
  const result = generateFormRendering(sourceToGenerate, snapshot, stateManagementSetting);

  //validate the generated TSX syntax before writing.
  const transpileResult = ts.transpileModule(result.source, {
    compilerOptions: {
      jsx: ts.JsxEmit.Preserve,
      target: ts.ScriptTarget.ES2019,
    },
    fileName: componentPath,
    reportDiagnostics: true,
  });

  const syntaxErrors = (transpileResult.diagnostics ?? []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error
  );

  if (syntaxErrors.length > 0) {
    const errorMessages = syntaxErrors
      .map((diagnostic) => {
        const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');

        if (!diagnostic.file || diagnostic.start === undefined) {
          return message;
        }

        const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);

        const sourceLine = diagnostic.file.text.split(/\r?\n/)[line];

        return [
          `Line ${line + 1}, Column ${character + 1}: ${message}`,
          sourceLine,
          `${' '.repeat(character)}^`,
        ].join('\n');
      })
      .join('\n\n');

    throw new Error(`Generated TSX contains syntax errors:\n${errorMessages}`);
  }

  // Avoid rewriting the file when nothing has changed.
  const changed = result.source !== originalSource;

  if (changed) {
    await writeFile(componentPath, result.source, 'utf8');
  }

  return {
    componentPath,
    changed,
    warnings: result.warnings,
  };
};
