// import React from 'react';
// import {
//   Form as SitecoreForm,
//   createDefaultFieldFactory,
// } from '@sitecore-jss/sitecore-jss-react-forms';
// import { withRouter } from 'next/router';
// import type { NextRouter } from 'next/router';

// import { sitecoreApiKey } from 'temp/config';

// interface BasicFormProps {
//   fields: any;
//   router: NextRouter;
// }

// const BasicForm = ({ fields, router }: BasicFormProps): JSX.Element => {
//   // console.log('First Sitecore Form Field:', JSON.stringify(fields.fields[0], null, 2));
//   // console.log('Sitecore Submit Button:', JSON.stringify(fields.fields[4], null, 2));
//   console.table(
//     fields.fields.map((field: any) => ({
//       name: field.model?.name,
//       title: field.model?.title,
//       fieldTypeItemId: field.model?.fieldTypeItemId,
//       valueFieldName: field.valueField?.name,
//       valueFieldId: field.valueField?.id,
//       isSubmitButton: !!field.buttonField,
//     }))
//   );
//   return (
//     // <div>
//     //   {fields.fields.map((field: any) => {
//     //     return (
//     //       <label className='flex gap-1'>{field.model.title}</label>
//     //       );
//     //   })}
//     // </div>
//     <SitecoreForm
//       form={fields}
//       language={router.locale}
//       sitecoreApiHost=""
//       sitecoreApiKey={sitecoreApiKey}
//       onRedirect={(url) => router.push(url)}
//     />
//   );
// };

// export default withRouter(BasicForm);

import React from 'react';

import { withRouter } from 'next/router';
import type { NextRouter } from 'next/router';

import { serializeForm, submitForm } from '@sitecore-jss/sitecore-jss-forms';
import { sitecoreApiKey } from 'temp/config';

interface BasicFormProps {
  fields: any;
  router: NextRouter;
}

const BasicForm = ({ fields, router }: BasicFormProps): JSX.Element => {
  console.log('Form Metadata:', fields.metadata);

  console.log('Form Elements:', JSON.stringify(fields.fields, null, 2));
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const [submissionErrors, setSubmissionErrors] = React.useState<string[]>([]);

  const [fieldValues, setFieldValues] = React.useState<Record<string, string>>(() => {
    const initialValues: Record<string, string> = {};
    fields.fields.forEach((field: any) => {
      if (field.valueField?.name) {
        initialValues[field.valueField.name] = String(field.valueField.value ?? '');
      }
    });
    return initialValues;
  });

  const handleFieldChange = (fieldName: string, value: string): void => {
    setFieldValues((previousValues) => ({
      ...previousValues,
      [fieldName]: value,
    }));
    setIsSubmitted(false);
  };

  const handlePrepareSubmission = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    // Prevent another submission while one is in progress
    if (isSubmitting) return;
    setIsSubmitting(true);

    // Clear previous response messages
    setIsSubmitted(false);
    setSubmissionErrors([]);

    const formElement = event.currentTarget;

    try {
      // Step 1: Serialize the original Sitecore form data
      const formData = serializeForm(fields);

      // Step 2: Merge our React state into the serialized data
      formData.mergeOverwritingExisting(fieldValues);

      // Step 3: Get the form submission URL
      const submitUrl = formElement.action;

      // Step 4: Submit the form to sitecore
      const result = await submitForm(formData, submitUrl);

      console.log('Sitecore Form Submission Result:', result);

      // Step 5: Handle successful submission
      if (result.success) {
        if (result.redirectUrl) {
          await router.push(result.redirectUrl);
          return;
        }

        // Clear all input values
        setFieldValues((previousValues) => {
          const clearedValues: Record<string, string> = {};

          Object.keys(previousValues).forEach((fieldName) => {
            clearedValues[fieldName] = '';
          });

          return clearedValues;
        });

        setIsSubmitted(true);
      } else {
        // Step 6: Handle general submission errors
        setSubmissionErrors(result.errors ?? []);
      }
    } catch (error) {
      console.error('Form submission failed:', error);

      setSubmissionErrors(['Something went wrong while submitting the form. Please try again.']);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitUrl =
    `/api/jss/formbuilder` +
    `?fxb.FormItemId=${fields.metadata.itemId}` +
    `&fxb.HtmlPrefix=${fields.htmlPrefix}` +
    `&sc_apikey=${sitecoreApiKey}` +
    `&sc_itemid=${fields.contextItemId}` +
    (router.locale ? `&sc_lang=${router.locale}` : '');

  return (
    <div className="mx-auto max-w-xl p-6">
      <form
        action={submitUrl}
        method="POST"
        onSubmit={handlePrepareSubmission}
        className="space-y-5"
      >
        {fields.fields.map((field: any, index: number) => {
          const model = field.model;

          const fieldTypeId = String(model?.fieldTypeItemId ?? '')
            .replace(/[{}]/g, '')
            .toUpperCase();

          const fieldKey = field.fieldIdField?.value ?? field.valueField?.id ?? `field-${index}`;

          switch (fieldTypeId) {
            // Single Line Text
            case '4EE89EA7-CEFE-4C8E-8532-467EF64591FC':
              return (
                <div key={fieldKey} className="flex flex-col gap-2">
                  <label htmlFor={field.valueField.id} className="font-medium text-gray-700">
                    {model.title}
                  </label>

                  <input
                    id={field.valueField.id}
                    name={field.valueField.name}
                    type="text"
                    value={fieldValues[field.valueField.name] ?? ''}
                    onChange={(event) =>
                      handleFieldChange(field.valueField.name, event.target.value)
                    }
                    placeholder={model.placeholderText}
                    required={Boolean(model.required)}
                    minLength={model.minLength != null ? Number(model.minLength) : undefined}
                    maxLength={model.maxLength != null ? Number(model.maxLength) : undefined}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              );

            // Email
            case '04C39CAC-8976-4910-BE0D-879ED3368429':
              return (
                <div key={fieldKey} className="flex flex-col gap-2">
                  <label htmlFor={field.valueField.id} className="font-medium text-gray-700">
                    {model.title}
                  </label>

                  <input
                    id={field.valueField.id}
                    name={field.valueField.name}
                    type="email"
                    value={fieldValues[field.valueField.name] ?? ''}
                    onChange={(event) =>
                      handleFieldChange(field.valueField.name, event.target.value)
                    }
                    placeholder={model.placeholderText}
                    required={Boolean(model.required)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              );

            // Telephone
            case 'DF74F55B-47E6-4D1C-92F8-B0D46A7B2704':
              return (
                <div key={fieldKey} className="flex flex-col gap-2">
                  <label htmlFor={field.valueField.id} className="font-medium text-gray-700">
                    {model.title}
                  </label>

                  <input
                    id={field.valueField.id}
                    name={field.valueField.name}
                    type="tel"
                    value={fieldValues[field.valueField.name] ?? ''}
                    onChange={(event) =>
                      handleFieldChange(field.valueField.name, event.target.value)
                    }
                    placeholder={model.placeholderText}
                    required={Boolean(model.required)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              );

            // Multiple Line Text
            case 'A296A1C1-0DA0-4493-A92E-B8191F43AEC6':
              return (
                <div key={fieldKey} className="flex flex-col gap-2">
                  <label htmlFor={field.valueField.id} className="font-medium text-gray-700">
                    {model.title}
                  </label>

                  <textarea
                    id={field.valueField.id}
                    name={field.valueField.name}
                    value={fieldValues[field.valueField.name] ?? ''}
                    onChange={(event) =>
                      handleFieldChange(field.valueField.name, event.target.value)
                    }
                    rows={5}
                    placeholder={model.placeholderText}
                    required={Boolean(model.required)}
                    minLength={model.minLength != null ? Number(model.minLength) : undefined}
                    maxLength={model.maxLength != null ? Number(model.maxLength) : undefined}
                    className="w-full resize-y rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              );

            // Submit Button
            case '7CE25CAB-EF3A-4F73-AB13-D33BDC1E4EE2':
              return (
                <div key={fieldKey}>
                  {isSubmitted && (
                    <div className="rounded-md bg-green-100 p-4 text-green-800">
                      Your form has been submitted successfully!
                    </div>
                  )}

                  {submissionErrors.length > 0 && (
                    <div className="rounded-md bg-red-100 p-4 text-red-800">
                      {submissionErrors.map((error, index) => (
                        <p key={index}>{error}</p>
                      ))}
                    </div>
                  )}
                  <button
                    type="submit"
                    name={field.buttonField.name}
                    disabled={isSubmitting}
                    className="rounded-md bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : model.title}
                  </button>
                </div>
              );

            // Unsupported field type
            default:
              return (
                <p key={fieldKey} className="text-sm text-red-600">
                  Unsupported field: {model.title} ({fieldTypeId})
                </p>
              );
          }
        })}
      </form>
      <div className="mt-8 rounded-md bg-gray-100 p-4">
        <h3 className="mb-2 font-semibold">Current React State</h3>

        <pre className="overflow-auto text-xs">{JSON.stringify(fieldValues, null, 2)}</pre>
      </div>
    </div>
  );
};

export default withRouter(BasicForm);
