import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const LIST_BOX_FIELD_TYPE = '{222A2121-D370-4C6F-80A3-03C930B718BF}';

/**
 * Generates the JSX for a Sitecore List Box element.
 */
export const generateListBox = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={
        field.model.multipleSelection
          ? (
              Array.isArray(formValues[${fieldItemId}])
                ? formValues[${fieldItemId}] as string[]
                : field.model.items
                    ?.filter((item: any) => item.selected)
                    .map((item: any) => item.value) ?? []
            )
          : String(
              formValues[${fieldItemId}] ??
              field.model.items?.find((item: any) => item.selected)?.value ??
              ''
            )
      }
      onChange={(event) =>
        updateFormValue(
          ${fieldItemId},
          field.model.multipleSelection
            ? Array.from(event.target.selectedOptions, (option) => option.value)
            : event.target.value
        )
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

      <input
        type="hidden"
        name={field.valueField?.name}
      />

      <select
        id={field.valueField?.id}
        name={field.valueField?.name}
        multiple={field.model.multipleSelection}
        size={field.model.rows}
        className=""
        ${inputValueAttributes}
        required={field.model.required}
        data-sc-tracking={field.model.isTrackingEnabled}
        data-sc-field-name={field.model.name}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      >
        {field.model.items?.map((item: any) => (
          <option
            key={item.itemId}
            value={item.value}
            ${optionSelectedAttribute}
            className=""
          >
            {item.text}
          </option>
        ))}
      </select>
    </div>
  );
})()}`;
};
