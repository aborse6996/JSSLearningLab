import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const CHECKBOX_LIST_FIELD_TYPE = '{D86A361A-D4FF-46B2-9E97-A37FC5B1FE1A}';

/**
 * Generates the JSX for a Sitecore Checkbox List element.
 */
export const generateCheckboxList = (
  element: SitecoreFormElementSnapshot
): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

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
            defaultChecked={item.selected}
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