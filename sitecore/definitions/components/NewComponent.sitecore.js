export default (manifest) => {
  manifest.addComponent({
    name: 'NewComponent',
    displayName: 'New Component',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'heading',
        type: 'Single-Line Text',
      },
      {
        name: 'content',
        type: 'Rich Text',
      },
    ],
  });
};
