export const mockRequests = [
  {
    id: 'req-001',
    title: 'Need help building a Notion-style dashboard',
    description: 'Looking for a frontend engineer who can help me design an engaging dashboard with React and Tailwind.',
    category: 'Design',
    urgency: 'Medium',
    tags: ['React', 'UI', 'Dashboard'],
    location: 'Remote',
    status: 'Open',
    helpers: 3,
    createdAt: '2h ago',
    requester: 'Morgan',
  },
  {
    id: 'req-002',
    title: 'Help with AI prompt suggestions for community requests',
    description: 'I want to refine how my platform suggests related skills and tags with AI.',
    category: 'AI',
    urgency: 'High',
    tags: ['AI', 'Suggestion', 'NLP'],
    location: 'Worldwide',
    status: 'Open',
    helpers: 7,
    createdAt: '6h ago',
    requester: 'Avery',
  },
  {
    id: 'req-003',
    title: 'Can someone review my onboarding flow?',
    description: 'Review my user onboarding page and propose improvements for trust and conversion.',
    category: 'UX',
    urgency: 'Low',
    tags: ['UX', 'Onboarding', 'Research'],
    location: 'Remote',
    status: 'Open',
    helpers: 5,
    createdAt: '1d ago',
    requester: 'Taylor',
  },
];

export const mockNotifications = [
  { id: 'note-01', title: 'New helper joined your request', subtitle: 'Jamie is ready to help.', time: '10m ago', read: false },
  { id: 'note-02', title: 'AI insight available', subtitle: 'We generated a new target audience trend.', time: '1h ago', read: false },
  { id: 'note-03', title: 'Profile completed', subtitle: 'Your onboarding is 85% complete.', time: '2d ago', read: true },
];

export const mockLeaderboard = [
  { id: 'lead-01', name: 'Riley Chen', score: 1180, badge: 'Expert', role: 'Top Helper' },
  { id: 'lead-02', name: 'Noah Patel', score: 950, badge: 'Mentor', role: 'Fast Responder' },
  { id: 'lead-03', name: 'Samira Khan', score: 780, badge: 'Guide', role: 'Value Partner' },
];
