import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const DROPDOWN_LIST_FIELD_TYPE = '{E0CFADEE-1AC0-471D-A820-2E70D1547B4B}';

/**
 * Generates the JSX for a Sitecore Dropdown List element.
 */
export const generateDropdownList = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={String(
        formValues[${fieldItemId}] ??
        field.model.items?.find((item: any) => item.selected)?.value ??
        ''
      )}
        onChange={(event) =>
          updateFormValue(${fieldItemId}, event.target.value)
        }`
      : '';

  const optionSelectedAttribute =
    stateManagementSetting === 'enabled' ? '' : 'selected={item.selected}';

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

      <select
        id={field.valueField?.id}
        name={field.valueField?.name}
        className=""
        ${inputValueAttributes}
        required={field.model.required}
        data-sc-tracking={field.model.isTrackingEnabled}
        data-sc-field-name={field.model.name}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      >
        {field.model.showEmptyItem && (
          <option label=" " value="" />
        )}

        {field.model.items?.map((item: any) => (
          <option
            key={item.itemId}
            value={item.value}
            ${optionSelectedAttribute}
          >
            {item.text}
          </option>
        ))}
      </select>
    </div>
  );
})()}`;
};
