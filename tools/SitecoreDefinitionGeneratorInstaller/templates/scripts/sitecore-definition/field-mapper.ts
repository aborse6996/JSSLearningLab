import { CommonFieldTypes } from '@sitecore-jss/sitecore-jss-dev-tools';
import type { ParsedSitecoreField, SitecoreFieldType } from './parser';

export interface SitecoreManifestField {
  name: string;
  type: string;
}

const SitecoreFieldTypeMap: Record<SitecoreFieldType, string> = {
  SingleLineText: CommonFieldTypes.SingleLineText,
  MultiLineText: CommonFieldTypes.MultiLineText,
  RichText: CommonFieldTypes.RichText,
};

export function mapSitecoreFieldType(sitecoreType: SitecoreFieldType): string {
  return SitecoreFieldTypeMap[sitecoreType];
}

/**
 * Converts parsed component fields into Sitecore manifest fields.
 */
export function mapParsedFields(fields: ParsedSitecoreField[]): SitecoreManifestField[] {
  return fields.map((field) => ({
    name: field.name,
    type: mapSitecoreFieldType(field.sitecoreType),
  }));
}
