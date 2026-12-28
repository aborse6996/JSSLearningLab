import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const RADIO_BUTTON_LIST_FIELD_TYPE = '{EDBD38A8-1AE9-42EC-8CCD-F5B0E2998B4F}';

/**
 * Generates the JSX for a Sitecore Radio Button List element.
 */
export const generateRadioButtonList = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const selectedValueDeclaration =
    stateManagementSetting === 'enabled'
      ? `const selectedValue = String(
        formValues[${fieldItemId}] ??
        field.model.items?.find((item: any) => item.selected)?.value ??
        ''
      );`
      : '';

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `checked={selectedValue === String(item.value)}
        onChange={() =>
          updateFormValue(${fieldItemId}, String(item.value))
        }`
      : 'defaultChecked={item.selected}';

  return `{(() => {
  ${fieldLookup}

  ${selectedValueDeclaration}

  return (
    <div className="">
      <label className="">
        {field.model.title}
      </label>

      {field.model.items?.map((item: any) => (
        <label
          key={item.itemId}
          className=""
        >
          <input
            type="radio"
            name={field.valueField?.name}
            ${inputValueAttributes}
            value={item.value}
            required={field.model.required}
            data-sc-tracking={field.model.isTrackingEnabled}
            data-sc-field-name={field.model.name}
            data-sc-field-key={field.model.conditionSettings.fieldKey}
          />
          {item.text}
        </label>
      ))}
    </div>
  );
})()}`;
};
