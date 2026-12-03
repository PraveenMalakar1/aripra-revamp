// TEST ONLY (2026-12-03): a dummy case study to check the staging workflow.
// Placeholder copy, not real. Remove this file, its import in ./index.js,
// its entry in ../data.js and public/case-studies/aripra-test.png before
// anything goes to main / production.
const aripraTest = {
  slug: 'aripra-test',
  name: 'Aripra',
  badge: 'Client Story - Aripra (Test)',
  title: 'Test case study: from an idea to a working product.',
  subtitle: 'This is a dummy case study for testing the staging site. The text and numbers below are placeholders.',
  description: 'Dummy case study for testing the staging site.',
  stats: [
    { value: 100, label: 'test stat one', suffix: '%' },
    { value: 2, label: 'test stat two', suffix: 'x' },
    { value: 50, label: 'test stat three' },
    { text: 'Test', label: 'test stat four' },
  ],
  client: [
    'Placeholder client text. This paragraph shows where the client description goes on a real case study.',
  ],
  problem: [
    'Placeholder problem text. This paragraph shows where the problem description goes.',
    'A second placeholder paragraph, to check spacing between paragraphs.',
  ],
  builtIntro: 'Placeholder intro for the What We Built section.',
  features: [
    { title: 'Test feature one.', body: ['Placeholder text for the first feature.'] },
    { title: 'Test feature two.', body: ['Placeholder text for the second feature.'] },
    { title: 'Test feature three.', body: ['Placeholder text for the third feature.'] },
  ],
  outcome: [
    'Placeholder outcome text. This paragraph shows where the results go.',
  ],
  facts: [
    ['Product', 'Aripra - Test Case Study'],
    ['Geography', 'Test'],
    ['Engagement', 'Test'],
    ['Status', 'Test only'],
  ],
};

export default aripraTest;
