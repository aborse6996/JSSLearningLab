import {
  SitecoreFormsSnapshot,
  SitecoreFormElementSnapshot,
  SitecoreFormMetadata,
} from '../types/form-snapshot';

import { SitecoreFormRendering } from './find-form-renderings';

type UnknownRecord = Record<string, unknown>;

/**
 * Checks whether a value is a non-null object.
 */
const isRecord = (value: unknown): value is UnknownRecord => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/**
 * Retrieves a required string property.
 * Throws an error if the property is missing or invalid.
 */
const getRequiredString = (source: UnknownRecord, property: string, location: string): string => {
  const value = source[property];

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Expected a non-empty string at ${location}.${property}`);
  }

  return value;
};

/**
 * Removes selected properties from an object.
 * The original object is not modified.
 */
const omitProperties = (source: UnknownRecord, excludedProperties: string[]): UnknownRecord => {
  const result: UnknownRecord = {};

  for (const [key, value] of Object.entries(source)) {
    if (!excludedProperties.includes(key)) {
      result[key] = value;
    }
  }

  return result;
};

/**
 * Extracts an individual Sitecore Form element.
 *
 * Supports nested elements, such as fields inside a Section.
 */
const extractFormElement = (element: unknown, location: string): SitecoreFormElementSnapshot => {
  if (!isRecord(element)) {
    throw new Error(`Invalid form element at ${location}`);
  }

  if (!isRecord(element.model)) {
    throw new Error(`Missing model object at ${location}`);
  }

  const rawModel = element.model;

  // Extract the element's identity from its model.
  const itemId = getRequiredString(rawModel, 'itemId', `${location}.model`);
  const name = getRequiredString(rawModel, 'name', `${location}.model`);
  const fieldTypeItemId = getRequiredString(rawModel, 'fieldTypeItemId', `${location}.model`);

  const templateId =
    typeof rawModel.templateId === 'string' && rawModel.templateId.trim()
      ? rawModel.templateId
      : undefined;

  // Keep all model properties except the identity properties
  // that have already been extracted.
  const model = omitProperties(rawModel, ['itemId', 'name', 'templateId', 'fieldTypeItemId']);

  // Preserve nested elements recursively.
  let children: SitecoreFormElementSnapshot[] | undefined;

  if (element.fields !== undefined) {
    if (!Array.isArray(element.fields)) {
      throw new Error(`Expected a nested fields array at ${location}.fields`);
    }

    children = element.fields.map((child, index) =>
      extractFormElement(child, `${location}.fields[${index}]`)
    );
  }

  // Preserve additional element-specific properties.
  // Submission-related properties such as navigationButtonsField
  // are retained here.
  const properties = omitProperties(element, [
    'model',
    'fields',
    'indexField',
    'fieldIdField',
    'valueField',
  ]);

  return {
    itemId,
    name,
    ...(templateId ? { templateId } : {}),
    fieldTypeItemId,
    model,
    ...(Object.keys(properties).length > 0 ? { properties } : {}),
    ...(children !== undefined ? { children } : {}),
  };
};

/**
 * Converts a Sitecore Form rendering into our snapshot structure.
 */
export const extractFormDefinition = (rendering: SitecoreFormRendering): SitecoreFormsSnapshot => {
  const rawMetadata = rendering.fields.metadata;

  if (!isRecord(rawMetadata)) {
    throw new Error('Missing or invalid Form metadata.');
  }

  // Extract the Form's identity.
  const itemId = getRequiredString(rawMetadata, 'itemId', 'fields.metadata');

  const name = getRequiredString(rawMetadata, 'name', 'fields.metadata');

  const templateId = getRequiredString(rawMetadata, 'templateId', 'fields.metadata');

  const fieldTypeItemId = getRequiredString(rawMetadata, 'fieldTypeItemId', 'fields.metadata');

  // Keep the remaining form metadata.
  const metadata = omitProperties(rawMetadata, [
    'itemId',
    'name',
    'templateId',
    'fieldTypeItemId',
  ]) as SitecoreFormMetadata;

  // Retrieve the individual elements.
  const rawElements = rendering.fields.fields;

  if (!Array.isArray(rawElements)) {
    throw new Error(`Form "${name}" (${itemId}) does not contain a valid fields array.`);
  }

  const elements = rawElements.map((element, index) =>
    extractFormElement(element, `fields.fields[${index}]`)
  );

  return {
    schemaVersion: 1,

    form: {
      itemId,
      name,
      templateId,
      fieldTypeItemId,
      metadata,
    },

    elements,
  };
};
