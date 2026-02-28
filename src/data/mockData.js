export const STAGES = [
  { id: 'wishlist',  label: 'Wishlist',   color: '#94a3b8', dot: 'dot-wishlist',  pill: 'stage-wishlist'  },
  { id: 'applied',   label: 'Applied',    color: '#38bdf8', dot: 'dot-applied',   pill: 'stage-applied'   },
  { id: 'interview', label: 'Interview',  color: '#a78bfa', dot: 'dot-interview', pill: 'stage-interview' },
  { id: 'offer',     label: 'Offer',      color: '#34d399', dot: 'dot-offer',     pill: 'stage-offer'     },
  { id: 'rejected',  label: 'Rejected',   color: '#fb7185', dot: 'dot-rejected',  pill: 'stage-rejected'  },
];

export const PRIORITIES = [
  { id: 'high',   label: 'High',   cls: 'priority-high'   },
  { id: 'medium', label: 'Medium', cls: 'priority-medium' },
  { id: 'low',    label: 'Low',    cls: 'priority-low'    },
];

export const WORK_TYPES = ['Remote', 'Onsite', 'Hybrid'];

export const sampleApplications = [
  {
    id: '1', company: 'Stripe', role: 'Senior Frontend Engineer',
    stage: 'interview', priority: 'high', workType: 'Remote',
    location: 'San Francisco, CA', salary: '$160,000 - $200,000',
    appliedDate: '2024-01-15', updatedDate: '2024-01-22',
    url: 'https://stripe.com/jobs', source: 'LinkedIn',
    notes: [
      { id: 'n1', text: 'Had a great first call with the recruiter. They emphasized culture fit.', date: '2024-01-16' },
      { id: 'n2', text: 'Technical screen scheduled for Jan 25. Need to review system design.', date: '2024-01-22' },
    ],
    reminders: [{ id: 'r1', text: 'Technical interview', date: '2024-01-25', done: false }],
    timeline: [
      { id: 't1', event: 'Applied online', date: '2024-01-15', stage: 'applied' },
      { id: 't2', event: 'Recruiter screen', date: '2024-01-16', stage: 'interview' },
    ],
  },
  {
    id: '2', company: 'Linear', role: 'Product Designer',
    stage: 'applied', priority: 'high', workType: 'Remote',
    location: 'Remote', salary: '$130,000 - $160,000',
    appliedDate: '2024-01-18', updatedDate: '2024-01-18',
    url: 'https://linear.app/jobs', source: 'Company Website',
    notes: [{ id: 'n3', text: 'Dream job. Applied directly. Portfolio reviewed by team.', date: '2024-01-18' }],
    reminders: [{ id: 'r2', text: 'Follow up if no response', date: '2024-02-01', done: false }],
    timeline: [{ id: 't3', event: 'Applied online', date: '2024-01-18', stage: 'applied' }],
  },
  {
    id: '3', company: 'Figma', role: 'Staff Engineer',
    stage: 'wishlist', priority: 'medium', workType: 'Hybrid',
    location: 'New York, NY', salary: '$200,000+',
    appliedDate: null, updatedDate: '2024-01-10',
    url: 'https://figma.com/jobs', source: 'Referral',
    notes: [{ id: 'n4', text: 'Friend works here. Waiting to get a referral.', date: '2024-01-10' }],
    reminders: [],
    timeline: [],
  },
  {
    id: '4', company: 'Vercel', role: 'DX Engineer',
    stage: 'offer', priority: 'high', workType: 'Remote',
    location: 'Remote', salary: '$140,000 - $170,000',
    appliedDate: '2024-01-05', updatedDate: '2024-01-23',
    url: 'https://vercel.com/jobs', source: 'Twitter',
    notes: [{ id: 'n5', text: 'Received offer! Need to compare with other options.', date: '2024-01-23' }],
    reminders: [{ id: 'r3', text: 'Offer deadline', date: '2024-01-30', done: false }],
    timeline: [
      { id: 't4', event: 'Applied online', date: '2024-01-05', stage: 'applied' },
      { id: 't5', event: 'Initial screen', date: '2024-01-10', stage: 'interview' },
      { id: 't6', event: 'Received offer', date: '2024-01-23', stage: 'offer' },
    ],
  },
  {
    id: '5', company: 'Notion', role: 'Frontend Engineer',
    stage: 'rejected', priority: 'medium', workType: 'Hybrid',
    location: 'San Francisco, CA', salary: '$130,000 - $160,000',
    appliedDate: '2023-12-20', updatedDate: '2024-01-12',
    url: 'https://notion.so/jobs', source: 'AngelList',
    notes: [{ id: 'n6', text: 'Rejected after second round. Good practice.', date: '2024-01-12' }],
    reminders: [],
    timeline: [
      { id: 't7', event: 'Applied online', date: '2023-12-20', stage: 'applied' },
      { id: 't8', event: 'Phone screen', date: '2023-12-28', stage: 'interview' },
      { id: 't9', event: 'Rejected', date: '2024-01-12', stage: 'rejected' },
    ],
  },
  {
    id: '6', company: 'GitHub', role: 'Senior SWE',
    stage: 'applied', priority: 'medium', workType: 'Remote',
    location: 'Remote', salary: '$170,000 - $210,000',
    appliedDate: '2024-01-20', updatedDate: '2024-01-20',
    url: 'https://github.com/about/careers', source: 'LinkedIn',
    notes: [],
    reminders: [],
    timeline: [{ id: 't10', event: 'Applied online', date: '2024-01-20', stage: 'applied' }],
  },
  {
    id: '7', company: 'Shopify', role: 'React Developer',
    stage: 'interview', priority: 'low', workType: 'Remote',
    location: 'Remote', salary: '$120,000 - $150,000',
    appliedDate: '2024-01-08', updatedDate: '2024-01-19',
    url: 'https://shopify.com/careers', source: 'Indeed',
    notes: [{ id: 'n7', text: 'Panel interview next week. Research their tech stack.', date: '2024-01-19' }],
    reminders: [{ id: 'r4', text: 'Panel interview', date: '2024-01-26', done: false }],
    timeline: [
      { id: 't11', event: 'Applied online', date: '2024-01-08', stage: 'applied' },
      { id: 't12', event: 'Initial screen', date: '2024-01-19', stage: 'interview' },
    ],
  },
];
