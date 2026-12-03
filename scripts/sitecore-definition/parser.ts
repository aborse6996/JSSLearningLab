import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';

/**
 * Sitecore field types currently supported by our generator.
 */
export const SUPPORTED_SITECORE_TYPES = ['SingleLineText', 'MultiLineText', 'RichText'] as const;

export type SitecoreFieldType = (typeof SUPPORTED_SITECORE_TYPES)[number];

/**
 * Structure returned for each field discovered in a component.
 */
export interface ParsedSitecoreField {
  name: string;
  sitecoreType: SitecoreFieldType;
}

export interface ComponentFieldsContext {
  sourceFile: ts.SourceFile;
  fieldsType: ts.TypeLiteralNode;
}

/**
 * Gets the name of a property from a TypeScript type declaration.
 */
function getPropertyName(member: ts.TypeElement): string | undefined {
  if (!ts.isPropertySignature(member) || !member.name) {
    return undefined;
  }

  if (ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)) {
    return member.name.text;
  }

  return undefined;
}

/**
 * Finds the nested fields object inside a component Props type.
 *
 * Supports declarations such as:
 *
 * type AboutPageProps = ComponentProps & {
 *   fields: {
 *     heading: Field<string>;
 *   };
 * };
 */
function findFieldsType(typeNode: ts.TypeNode): ts.TypeLiteralNode | undefined {
  // Check every part of an intersection or union type.
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    for (const type of typeNode.types) {
      const result = findFieldsType(type);

      if (result) {
        return result;
      }
    }
    return undefined;
  }

  // We need an object type to inspect its properties.
  if (!ts.isTypeLiteralNode(typeNode)) {
    return undefined;
  }

  // Find the property named "fields".
  const fieldsProperty = typeNode.members.find((member) => getPropertyName(member) === 'fields');

  // Make sure fields is a property with a type declaration.
  if (!fieldsProperty || !ts.isPropertySignature(fieldsProperty) || !fieldsProperty.type) {
    return undefined;
  }

  return ts.isTypeLiteralNode(fieldsProperty.type) ? fieldsProperty.type : undefined;
}

/**
 * Reads the value of @sitecoreType JSDoc annotation.
 */
function getSitecoreType(
  property: ts.PropertySignature,
  sourceFile: ts.SourceFile
): string | undefined {
  // Find the @sitecoreType annotation.
  const tag = ts.getJSDocTags(property).find((item) => item.tagName.text === 'sitecoreType');

  // Return undefined if the annotation doesn't exist.
  if (!tag || !tag.comment) {
    return undefined;
  }

  // Extract the annotation's value.
  const comment =
    typeof tag.comment === 'string'
      ? tag.comment
      : tag.comment.map((part) => part.getText(sourceFile)).join('');

  return comment.trim();
}

/**
 * Loads a component file and converts it into a TypeScript AST.
 */
function laodComponentSource(componentFilePath: string): ts.SourceFile {
  // Convert the supplied path into an absolute path.
  const absolutePath = path.resolve(componentFilePath);

  // Check whether the component file exists.
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Component file not found: ${absolutePath}`);
  }

  // Read the component's source code.
  const sourceText = fs.readFileSync(absolutePath, 'utf-8');

  // Convert the source code into a TypeScript AST.
  const sourceFile = ts.createSourceFile(
    absolutePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

  return sourceFile;
}

/**
 * Finds a component's Props type declaration.
 */
function findPropsType(sourceFile: ts.SourceFile, propsTypeName: string): ts.TypeAliasDeclaration {
  const propsType = sourceFile.statements.find(
    (statement): statement is ts.TypeAliasDeclaration =>
      ts.isTypeAliasDeclaration(statement) && statement.name.text === propsTypeName
  );

  if (!propsType) {
    throw new Error(`Could not find type declaration "${propsTypeName}"`);
  }

  return propsType;
}

/**
 * Locates the fields object inside a component's Props declaration.
 */
function getComponentFieldsContext(
  componentFilePath: string,
  propsTypeName: string
): ComponentFieldsContext {
  // Step 1: Load and parse the component file.
  const sourceFile = laodComponentSource(componentFilePath);

  // Step 2: Find the component's Props declaration.
  const propsType = findPropsType(sourceFile, propsTypeName);

  // Step 3: Find it's nested fields object.
  const fieldsType = findFieldsType(propsType.type);

  // Step 4: Make sure we found the fields object.
  if (!fieldsType) {
    throw new Error(`Could not find a nested fields object in "${propsTypeName}"`);
  }

  // Step 5: Return both pieces of information.
  return {
    sourceFile,
    fieldsType,
  };
}

/**
 * Extracts Sitecore field definitions from a fields object.
 */
function parseFields(context: ComponentFieldsContext): ParsedSitecoreField[] {
  const { sourceFile, fieldsType } = context;

  const parsedFields: ParsedSitecoreField[] = [];

  // Iterate through every member inside the fields object.
  for (const member of fieldsType.members) {
    // We only want property declarations.
    if (!ts.isPropertySignature(member)) {
      continue;
    }

    // Extract the property name.
    const name = getPropertyName(member);

    if (!name) {
      continue;
    }

    // Read it's @sitecoreType annotation.
    const sitecoreType = getSitecoreType(member, sourceFile);

    if (!sitecoreType) {
      throw new Error(`Field "${name}" is missing it's @sitecoreType annotation.`);
    }

    // Validate the Sitecore field type.
    if (!SUPPORTED_SITECORE_TYPES.includes(sitecoreType as SitecoreFieldType)) {
      throw new Error(`Unsupported Sitecore field type "${sitecoreType}" on field "${name}".`);
    }

    // Add the extracted field to our result.
    parsedFields.push({ name, sitecoreType: sitecoreType as SitecoreFieldType });
  }

  return parsedFields;
}

/**
 * Parses Sitecore fields from a React component's Props type.
 */
export function parseComponentFields(
  componentFilePath: string,
  propsTypeName: string
): ParsedSitecoreField[] {
  // Step 1: Locate the component's fields object.
  const context = getComponentFieldsContext(componentFilePath, propsTypeName);

  // Step 2: Extract the fields and their Sitecore types.
  const parsedFields = parseFields(context);

  // Step 3: Return the extracted fields.
  return parsedFields;
}
