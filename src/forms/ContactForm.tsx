import React from 'react';

interface ContactFormProps {
  fields: any;
}

const ContactForm = ({ fields }: ContactFormProps): JSX.Element => {
  /* @sitecore-form-helpers:start */
  const getFormField = (itemId: string) => {
    return fields?.fields?.find(
      (item: any) =>
        typeof item.model?.itemId === 'string' &&
        item.model.itemId.toLowerCase() === itemId.toLowerCase()
    );
  };
  /* @sitecore-form-helpers:end */

  return (
    <div>
      {/* @sitecore-elements:start */}
      {/* @sitecore-element:start id="d47a4821-c909-4443-9333-5cf0f65653e5" name="Single-Line Text" */}
      {/* @sitecore-preserve */}
      {(() => {
        const field = getFormField('d47a4821-c909-4443-9333-5cf0f65653e5');

        if (!field) return null;

        return (
          <div className="">
            <label htmlFor={field.valueField?.id} className="">
              {field.model.title}

              {field.model.required && <span className="">*</span>}
            </label>

            <input
              id={field.valueField?.id}
              name={field.valueField?.name}
              type="text"
              defaultValue={field.model.value ?? ''}
              placeholder={field.model.placeholderText ?? ''}
              required={field.model.required}
              minLength={field.model.minLength}
              maxLength={field.model.maxLength}
              className=""
            />
          </div>
        );
      })()}
      {/* @sitecore-element:end id="d47a4821-c909-4443-9333-5cf0f65653e5" */}

      {/* @sitecore-element:start id="0ab226ae-653f-4ea1-905f-eecc907580e0" name="Email" */}
      {/* @sitecore-preserve */}
      {(() => {
        const field = getFormField('0ab226ae-653f-4ea1-905f-eecc907580e0');

        if (!field) return null;

        return (
          <div className="">
            <label htmlFor={field.valueField?.id} className="">
              {field.model.title}

              {field.model.required && <span className="">*</span>}
            </label>

            <input
              id={field.valueField?.id}
              name={field.valueField?.name}
              type="email"
              defaultValue={field.model.value ?? ''}
              placeholder={field.model.placeholderText ?? ''}
              required={field.model.required}
              minLength={field.model.minLength}
              maxLength={field.model.maxLength}
              className=""
            />
          </div>
        );
      })()}
      {/* @sitecore-element:end id="0ab226ae-653f-4ea1-905f-eecc907580e0" */}

      {/* @sitecore-element:start id="4bcafadd-ea9f-448e-af49-7fdb8f65086e" name="Password" */}
      {/* @sitecore-preserve */}
      {(() => {
        const field = getFormField('4bcafadd-ea9f-448e-af49-7fdb8f65086e');

        if (!field) return null;

        return (
          <div className="">
            <label htmlFor={field.valueField?.id} className="">
              {field.model.title}
            </label>

            <input
              id={field.valueField?.id}
              name={field.valueField?.name}
              type="password"
              placeholder={field.model.placeholderText}
              minLength={field.model.minLength}
              maxLength={field.model.maxLength > 0 ? field.model.maxLength : undefined}
              required={field.model.required}
              className=""
              data-sc-tracking={field.model.isTrackingEnabled}
              data-sc-field-name={field.model.name}
              data-sc-field-key={field.model.conditionSettings.fieldKey}
            />
          </div>
        );
      })()}
      {/* @sitecore-element:end id="4bcafadd-ea9f-448e-af49-7fdb8f65086e" */}

      {/* @sitecore-element:start id="fa1cb5c4-db6e-480b-88cb-6da3a40d0e73" name="Submit Button" */}
      {/* @sitecore-preserve */}
      {(() => {
        const field = getFormField('fa1cb5c4-db6e-480b-88cb-6da3a40d0e73');

        if (!field) return null;

        return (
          <>
            <input
              type="submit"
              value={field.model.title}
              className=""
              name={'fxb.291453d8-25c2-495b-b518-9d099cb740c9.fa1cb5c4-db6e-480b-88cb-6da3a40d0e73'}
              data-sc-field-key={field.model.conditionSettings.fieldKey}
            />

            <input
              type="hidden"
              id=""
              name={'fxb.291453d8-25c2-495b-b518-9d099cb740c9.NavigationButtons'}
              value={'fa1cb5c4-db6e-480b-88cb-6da3a40d0e73'}
            />

            <input
              type="hidden"
              name={'fxb.291453d8-25c2-495b-b518-9d099cb740c9.fa1cb5c4-db6e-480b-88cb-6da3a40d0e73'}
              value={'0'}
            />
          </>
        );
      })()}
      {/* @sitecore-element:end id="fa1cb5c4-db6e-480b-88cb-6da3a40d0e73" */}
      {/* @sitecore-elements:end */}
    </div>
  );
};

export default ContactForm;

