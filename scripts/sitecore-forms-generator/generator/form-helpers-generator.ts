export const generateFormHelpers = (): string => {
  return `
  const getFormField = (itemId: string) => {
    return fields?.fields?.find(
      (item: any) =>
        typeof item.model?.itemId === 'string' &&
        item.model.itemId.toLowerCase() === itemId.toLowerCase()
    );
  };
`;
};
