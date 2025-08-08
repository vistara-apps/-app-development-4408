export const sampleTips = [
  {
    id: 'tip-1',
    content: 'Start your day by making your bed. This simple 2-minute task creates an immediate sense of accomplishment and sets a productive tone for the rest of your day.',
    category: 'Morning Routine',
    contextTags: ['productivity', 'habits', 'morning'],
    createdAt: '2024-01-15T08:00:00Z',
    isPremium: false,
  },
  {
    id: 'tip-2',
    content: 'Use the 2-minute rule: if something takes less than 2 minutes to complete, do it immediately rather than adding it to your to-do list.',
    category: 'Productivity',
    contextTags: ['time-management', 'efficiency', 'habits'],
    createdAt: '2024-01-15T10:30:00Z',
    isPremium: false,
  },
  {
    id: 'tip-3',
    content: 'During phone calls or virtual meetings, stand up and walk around. This increases blood flow to your brain and can improve focus by up to 12%.',
    category: 'Health & Wellness',
    contextTags: ['movement', 'focus', 'work'],
    createdAt: '2024-01-15T14:15:00Z',
    isPremium: false,
  },
  {
    id: 'tip-4',
    content: 'Keep a water bottle at your desk and take a sip every time you check your phone. This creates a positive habit stack and helps you stay hydrated.',
    category: 'Health & Wellness',
    contextTags: ['hydration', 'habits', 'wellness'],
    createdAt: '2024-01-15T16:45:00Z',
    isPremium: false,
  },
  {
    id: 'tip-5',
    content: 'Use the Pomodoro Technique: Work for 25 minutes, then take a 5-minute break. This helps maintain focus and prevents mental fatigue.',
    category: 'Productivity',
    contextTags: ['focus', 'time-management', 'breaks'],
    createdAt: '2024-01-15T09:20:00Z',
    isPremium: true,
  },
  {
    id: 'tip-6',
    content: 'Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds to reduce eye strain from screens.',
    category: 'Health & Wellness',
    contextTags: ['eye-health', 'screens', 'breaks'],
    createdAt: '2024-01-15T11:10:00Z',
    isPremium: false,
  },
];

export const sampleRoutines = [
  {
    id: 'routine-1',
    name: 'Morning Routine',
    timeWindow: '6:00 - 9:00 AM',
    locationContext: 'home',
    tags: ['morning', 'personal', 'energy'],
  },
  {
    id: 'routine-2',
    name: 'Work Focus Time',
    timeWindow: '9:00 AM - 12:00 PM',
    locationContext: 'office',
    tags: ['work', 'productivity', 'focus'],
  },
  {
    id: 'routine-3',
    name: 'Lunch Break',
    timeWindow: '12:00 - 1:00 PM',
    locationContext: 'various',
    tags: ['break', 'nutrition', 'recharge'],
  },
  {
    id: 'routine-4',
    name: 'Evening Wind-down',
    timeWindow: '7:00 - 9:00 PM',
    locationContext: 'home',
    tags: ['evening', 'relaxation', 'personal'],
  },
];

export const sampleUser = {
  id: 'user-1',
  name: 'Demo User',
  email: 'demo@routinetips.ai',
  createdAt: '2024-01-01T00:00:00Z',
  preferences: {
    frequency: 'moderate',
    categories: ['Productivity', 'Health & Wellness', 'Mindfulness'],
    notifications: true,
  },
  subscriptionStatus: 'free',
  locale: 'en-US',
};