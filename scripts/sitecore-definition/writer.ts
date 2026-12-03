import * as fs from 'fs';
import * as path from 'path';
import * as prettier from 'prettier';

export interface SitecoreDefinitionWriterOPtions {
  componentName: string;
  source: string;
  definitionsDirectory?: string;
}

/**
 * Writes a generated Sitecore definition to disk.
 */
export function writeSitecoreDefinition(options: SitecoreDefinitionWriterOPtions): string {
  const {
    componentName,
    source,
    definitionsDirectory = 'sitecore/definitions/components',
  } = options;

  // Ensure the component name is safe for a filename.
  if (!/^[A-Z][A-Za-z0-9_-]*$/.test(componentName)) {
    throw new Error(`Invalid component name: "${componentName}"`);
  }

  // Resolve the output directory.
  const outputDirectory = path.resolve(definitionsDirectory);

  // Create the directory if it doesn't exists
  fs.mkdirSync(outputDirectory, { recursive: true });

  // Build the definition filename
  const outputPath = path.join(outputDirectory, `${componentName}.sitecore.js`);

  // Normalize the generated source
  const prettierOptions = prettier.resolveConfig.sync(outputPath) ?? {};

  const formattedSource = prettier.format(source, {
    ...prettierOptions,
    parser: 'babel',
  });

  // Write the generated definition
  fs.writeFileSync(outputPath, formattedSource, 'utf-8');

  return outputPath;
}
