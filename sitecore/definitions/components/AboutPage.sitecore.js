export default (manifest) => {
  manifest.addComponent({
    name: 'AboutPage',
    displayName: 'About Page',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'heading',
        type: 'Single-Line Text',
      },
      {
        name: 'entry',
        type: 'Rich Text',
      },
    ],
  });
};
