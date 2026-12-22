/**
 * Represents a captured Sitecore Form definition.
 */
export interface SitecoreFormsSnapshot {
  schemaVersion: 1;

  form: SitecoreFormSnapshot;

  elements: SitecoreFormElementSnapshot[];
}

/**
 * Represents the Sitecore Form itself.
 */
export interface SitecoreFormSnapshot {
  itemId: string;
  name: string;
  templateId: string;
  fieldTypeItemId: string;

  metadata: SitecoreFormMetadata;
}

/**
 * Represents the metadata associated with a Sitecore Form.
 *
 * Additional properties are allowed because Sitecore metadata
 * can contain properties that vary between configurations.
 */
export interface SitecoreFormMetadata {
  isAjax?: boolean;
  isTrackingEnabled?: boolean;
  isRobotDetectionAvailable?: boolean;
  isRobotDetectionEnabled?: boolean;
  isTemplate?: boolean;

  title?: string;
  cssClass?: string;

  cssClassSettings?: Record<string, unknown>;

  thumbnail?: string;
  scripts?: string[];
  styles?: string[];

  [key: string]: unknown;
}

export interface SitecoreFormElementPropertyFieldSnapshot {
  name: string;
  id: string | null;
  value: string;
}

export interface SitecoreFormElementPropertiesSnapshot {
  buttonField?: SitecoreFormElementPropertyFieldSnapshot;
  navigationButtonsField?: SitecoreFormElementPropertyFieldSnapshot;
  navigationStepField?: SitecoreFormElementPropertyFieldSnapshot;

  [key: string]: unknown;
}

/**
 * Represents an individual Sitecore Form element.
 *
 * The model is intentionally flexible because different
 * Sitecore element types have different model properties.
 */
export interface SitecoreFormElementSnapshot {
  itemId: string;
  name: string;
  templateId?: string;
  fieldTypeItemId: string;

  model: Record<string, unknown>;

  /**
   * Stores additional element-specific configuration
   * that exists outside the model object.
   *
   * Example: Submit Button navigation configuration.
   */
  properties?: SitecoreFormElementPropertiesSnapshot;

  /**
   * Contains nested elements, such as fields inside a Section.
   */
  children?: SitecoreFormElementSnapshot[];
}
