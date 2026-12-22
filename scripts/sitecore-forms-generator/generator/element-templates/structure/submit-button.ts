import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const SUBMIT_BUTTON_FIELD_TYPE = '{7CE25CAB-EF3A-4F73-AB13-D33BDC1E4EE2}';

/**
 * Generates the JSX for a Sitecore Submit Button element.
 */
export const generateSubmitButton = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  const properties = element.properties;

  if (
    !properties?.buttonField ||
    !properties.navigationButtonsField ||
    !properties.navigationStepField
  ) {
    throw new Error(`Missing navigation properties for Submit Button: "${element.name}"`);
  }

  const buttonName = JSON.stringify(properties.buttonField.name);

  const navigationButtonsName = JSON.stringify(properties.navigationButtonsField.name);

  const navigationButtonsValue = JSON.stringify(properties.navigationButtonsField.value);

  const navigationStepName = JSON.stringify(properties.navigationStepField.name);

  const navigationStepValue = JSON.stringify(properties.navigationStepField.value);

  return `{(() => {
  ${fieldLookup}

  return (
    <>
      <input
        type="submit"
        value={field.model.title}
        className=""
        name={${buttonName}}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      />

      <input
        type="hidden"
        id=""
        name={${navigationButtonsName}}
        value={${navigationButtonsValue}}
      />

      <input
        type="hidden"
        name={${navigationStepName}}
        value={${navigationStepValue}}
      />
    </>
  );
})()}`;
};
