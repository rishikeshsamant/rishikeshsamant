export default {
  title: 'Code04',
  cardLabel: 'Code04',
  date: '2024-10-19',
  image: 'garage-default.jpg',
  summary: 'Grid study testing responsive proportions across screens.',
  repoUrl: 'https://github.com/rishikeshsamant',
  content: [
    'Explores how fixed columns gracefully fold into single-column mobile stacks.',
    {
      type: 'code',
      language: 'css',
      code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1.25rem;\n}`,
    },
  ],
};
