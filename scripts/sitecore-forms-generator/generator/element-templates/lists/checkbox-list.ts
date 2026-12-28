import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const CHECKBOX_LIST_FIELD_TYPE = '{D86A361A-D4FF-46B2-9E97-A37FC5B1FE1A}';

/**
 * Generates the JSX for a Sitecore Checkbox List element.
 */
export const generateCheckboxList = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const selectedValuesDeclaration =
    stateManagementSetting === 'enabled'
      ? `const selectedValues = Array.isArray(formValues[${fieldItemId}])
      ? formValues[${fieldItemId}] as string[]
      : field.model.items
          ?.filter((item: any) => item.selected)
          .map((item: any) => item.value) ?? [];`
      : '';

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `checked={selectedValues.includes(item.value)}
        onChange={(event) => {
          const updatedValues = event.target.checked
            ? [...selectedValues, item.value]
            : selectedValues.filter(
                (value: string) => value !== item.value
              );

          updateFormValue(${fieldItemId}, updatedValues);
        }}`
      : 'defaultChecked={item.selected}';

  return `{(() => {
  ${fieldLookup}

  ${selectedValuesDeclaration}

  return (
    <div className="">
      <label className="">
        {field.model.title}
      </label>

      <input
        type="hidden"
        name={field.valueField?.name}
      />

      {field.model.items?.map((item: any) => (
        <label key={item.itemId}>
          <input
            type="checkbox"
            className=""
            name={field.valueField?.name}
            ${inputValueAttributes}
            value={item.value}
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
