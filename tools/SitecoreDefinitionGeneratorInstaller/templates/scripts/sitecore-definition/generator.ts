import type { SitecoreManifestField } from './field-mapper';

export interface SitecoreDefinitionOptions {
  componentName: string;
  displayName: string;
  fields: SitecoreManifestField[];
  allowedPlaceholders?: string[];
}

/**
 * Builds the JavaScript source for a Sitecore component definition.
 */
export function buildSitecoreDefinitionSource(options: SitecoreDefinitionOptions): string {
  // Use the supplied placeholders or default to jss-main.
  const allowedPlaceholders = options.allowedPlaceholders ?? ['jss-main'];

  // Convert the fields into JavaScript object declarations.
  const fieldsSource = options.fields
    .map((field) => {
      return `{
      name: ${JSON.stringify(field.name)},
      type: ${JSON.stringify(field.type)}
    }`;
    })
    .join(',\n');

  // Format the allowed placeholders.
  const placeholdersSource = allowedPlaceholders
    .map((placeholder) => `${JSON.stringify(placeholder)}`)
    .join(',\n');

  // Assemble the complete Sitecore definition file.
  return `
export default (manifest) => {
  manifest.addComponent({
    name: ${JSON.stringify(options.componentName)},
    displayName: ${JSON.stringify(options.displayName)},

    allowedPlaceholders: [${placeholdersSource}],

    fields: [
${fieldsSource}
    ],
  });
};
    `;
}
