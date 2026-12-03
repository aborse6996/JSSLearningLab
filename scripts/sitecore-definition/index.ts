import { parseComponentFields } from './parser';
import { mapParsedFields } from './field-mapper';
import { buildSitecoreDefinitionSource } from './generator';
import { writeSitecoreDefinition } from './writer';

export interface GenerateSitecoreDefinitionOptions {
  componentFilePath: string;
  propsTypeName: string;
  componentName: string;
  displayName: string;
  allowedPlaceholders?: string[];
  definitionDirectory?: string;
}

export type GenerateSitecoreDefinitionResult =
  | {
      componentName: string;
      success: true;
      outputPath: string;
    }
  | {
      componentName: string;
      success: false;
      error: string;
    };

export function generateSitecoreDefinition(options: GenerateSitecoreDefinitionOptions): string {
  const parsedFields = parseComponentFields(options.componentFilePath, options.propsTypeName);

  const mappedFields = mapParsedFields(parsedFields);

  const definitionSource = buildSitecoreDefinitionSource({
    componentName: options.componentName,
    displayName: options.displayName,
    fields: mappedFields,
    allowedPlaceholders: options.allowedPlaceholders,
  });

  const outputPath = writeSitecoreDefinition({
    componentName: options.componentName,
    source: definitionSource,
    definitionsDirectory: options.definitionDirectory,
  });

  return outputPath;
}

export function generateSitecoreDefinitions(
  components: GenerateSitecoreDefinitionOptions[]
): GenerateSitecoreDefinitionResult[] {
  return components.map((component) => {
    try {
      const outputPath = generateSitecoreDefinition(component);

      return {
        componentName: component.componentName,
        success: true,
        outputPath,
      };
    } catch (error) {
      return {
        componentName: component.componentName,
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });
}
