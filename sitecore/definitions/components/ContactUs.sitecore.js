export default (manifest) => {
  manifest.addComponent({
    name: 'ContactUs',
    displayName: 'Contact Us',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'contactushere',
        type: 'Single-Line Text',
      },
    ],
  });
};
