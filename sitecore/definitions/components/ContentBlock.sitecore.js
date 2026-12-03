export default (manifest) => {
  manifest.addComponent({
    name: 'ContentBlock',
    displayName: 'Content Block',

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
