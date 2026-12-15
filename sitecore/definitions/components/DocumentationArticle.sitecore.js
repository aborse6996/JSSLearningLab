export default (manifest) => {
  manifest.addComponent({
    name: 'DocumentationArticle',
    displayName: 'Documentation Article',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'title',
        type: 'Single-Line Text',
      },
      {
        name: 'description',
        type: 'Multi-Line Text',
      },
      {
        name: 'content',
        type: 'Rich Text',
      },
    ],
  });
};
