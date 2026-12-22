export default {
  title: 'Note07',
  date: '2024-12-12',
  shortText: 'Lorem ipsum dolor sit amet.',
  summary:
    'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sunt tempora iusto ducimus cumque quod. Nesciunt ab est mollitia inventore consectetur.',
  // Optional: drop an image in public/assets/notes/ and uncomment:
  // image: 'my-diagram.png',
  links: [{label: 'Useful Reference', url: 'https://developer.mozilla.org'}],
  content: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sunt tempora iusto ducimus cumque quod. Nesciunt ab est mollitia inventore consectetur.',
    {type: 'heading', text: 'Quick Takeaway'},
    {
      type: 'list',
      items: [
        'Each note lives in its own `.js` file inside `src/data/notes/`',
        'Images dropped into `public/assets/notes/` can be used as `image` or inline `{ type: "image", src: "file.png" }` blocks',
        'Latest notes automatically appear first on both the Notes page and Home page',
      ],
    },
  ],
};
