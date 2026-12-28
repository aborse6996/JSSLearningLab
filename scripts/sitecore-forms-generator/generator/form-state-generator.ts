/**
 * Generates the shared React state-management implementation
 * for a Sitecore Form.
 */
export const generateFormState = (): string => {
  return `const [formValues, setFormValues] = React.useState<Record<string, unknown>>({});

const updateFormValue = (itemId: string, value: unknown): void => {
  setFormValues((currentValues) => ({
    ...currentValues,
    [itemId]: value,
  }));
};`;
};
