import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const CHECKBOX_FIELD_TYPE = '{4DA85E8A-3B48-4BC6-9565-8C1F5F36DD1B}';

/**
 * Generates the JSX for a Sitecore Checkbox element.
 */
export const generateCheckbox = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

const inputValueAttributes =
  stateManagementSetting === 'enabled'
    ? `checked={Boolean(formValues[${fieldItemId}] ?? field.model.value ?? false)}
        onChange={(event) =>
          updateFormValue(${fieldItemId}, event.target.checked)
        }`
    : `defaultChecked={Boolean(field.model.value ?? false)}`;

  return `{(() => {
  ${fieldLookup}

  return (
    <label className="">
      <input
        type="checkbox"
        id={field.valueField?.id}
        name={field.valueField?.name}
        className=""
        ${inputValueAttributes}
        value="true"
        required={field.model.required}
      />

      {field.model.title}

      <input
        type="hidden"
        name={field.valueField?.name}
        value="false"
      />
    </label>
  );
})()}`;
};
