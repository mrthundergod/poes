// Tool registry: the home page builds itself from this list.
// To add a tool: put it in tools/<slug>/ (with its own index.html) and add an entry below.
//   status: 'live' links to the tool; 'soon' shows a "Coming soon" card.
window.SECTIONS = [
  {
    id: 'poe',
    name: 'Path of Exile',
    blurb: 'Planners and helpers for Path of Exile.',
    tools: [
      {
        slug: 'atlas-planner',
        name: 'Atlas Tree Planner',
        desc: 'Atlas passive tree viewer with a path planner. Pick your mechanics and it finds the best route, with goals, sharing and PNG export.',
        tags: ['Atlas', 'Planner'],
        status: 'live',
      },
      {
        slug: 'tool-2',
        name: 'Coming soon',
        desc: 'A new Path of Exile tool is on the way.',
        tags: [],
        status: 'soon',
      },
      {
        slug: 'tool-3',
        name: 'Coming soon',
        desc: 'A new Path of Exile tool is on the way.',
        tags: [],
        status: 'soon',
      },
    ],
  },
];
