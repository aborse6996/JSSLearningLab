import { SitecoreFormElementSnapshot } from 'scripts/sitecore-forms-generator/types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

/**
 * Sitecore File Upload field type ID.
 */
export const FILE_UPLOAD_FIELD_TYPE = '{7E9A0903-A52C-4843-BBE1-5B26BD162BED}';

/**
 * Generates JSX for a Sitecore File Upload element.
 */
export const generateFileUpload = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);
  return `{(() => {
  ${fieldLookup}

  return (
    <div className="">
      <label
        htmlFor={field.valueField?.id}
        className=""
      >
        {field.model.title}
      </label>

      <input
        id={field.valueField?.id}
        name={field.valueField?.name}
        className=""
        type="file"
        multiple={field.model.isMultiple}
        required={field.model.required}
        data-sc-tracking={field.model.isTrackingEnabled}
        data-sc-field-name={field.model.name}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      />
    </div>
  );
})()}`;
};
