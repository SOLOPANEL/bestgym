export const centerWorkouts = [
  { name: 'Strength', category: 'Power', imageClass: 'visual-strength', intensity: 'High' },
  { name: 'Yoga Flow', category: 'Mobility', imageClass: 'visual-yoga', intensity: 'Balanced' },
  { name: 'Dance Burn', category: 'Cardio', imageClass: 'visual-dance', intensity: 'Medium' },
  { name: 'Boxing', category: 'Combat', imageClass: 'visual-boxing', intensity: 'High' },
  { name: 'HIIT', category: 'Conditioning', imageClass: 'visual-hiit', intensity: 'High' },
  { name: 'Pilates Core', category: 'Control', imageClass: 'visual-pilates', intensity: 'Medium' },
];

export const homeWorkouts = [
  {
    name: 'Morning Burn',
    tag: 'Cardio',
    level: 'Beginner',
    duration: 25,
    trainer: 'Aarav',
    live: true,
    imageClass: 'visual-home-cardio',
  },
  {
    name: 'Power Yoga',
    tag: 'Yoga',
    level: 'Intermediate',
    duration: 35,
    trainer: 'Mira',
    live: false,
    imageClass: 'visual-home-yoga',
  },
  {
    name: 'Beat Sweat',
    tag: 'Dance',
    level: 'All levels',
    duration: 30,
    trainer: 'Kabir',
    live: true,
    imageClass: 'visual-home-dance',
  },
  {
    name: 'Core Reset',
    tag: 'Strength',
    level: 'Intermediate',
    duration: 40,
    trainer: 'Nisha',
    live: false,
    imageClass: 'visual-home-core',
  },
];

export default { centerWorkouts, homeWorkouts };
