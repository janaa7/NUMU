// Display-only values from Stitch screens 7–9. No linking or progress calculations.
import home from '../../assets/worlds/home.jpg'
import school from '../../assets/worlds/school.jpg'
export const sampleCode = 'NUMU-4827'
export const child = { age: 6, world: 'school', position: 2 }
export const weekly = { tasks: 18, time: 45, accuracy: 86, hints: 3 }
export const worlds = [
  { id: 'home', image: home, status: 'done', score: 92 },
  { id: 'school', image: school, status: 'playing', score: 86 },
  { id: 'maze', icon: 'conversion_path', status: 'after' },
  { id: 'garden', icon: 'park', status: 'locked' },
  { id: 'market', icon: 'storefront', status: 'locked' },
] as const
export const sessions = [
  { world: 'school', day: 17, minutes: 15, score: 86 },
  { world: 'school', day: 15, minutes: 12, score: 82 },
  { world: 'home', day: 12, minutes: 18, score: 92 },
]
export const schoolDetails = {
  completed: 7,
  total: 10,
  sessions: [
    { score: 72, height: 60 },
    { score: 76, height: 68 },
    { score: 80, height: 75 },
    { score: 82, height: 80 },
    { score: 86, height: 88 },
  ],
  skills: [
    { id: 'turn', score: 90 },
    { id: 'bag', score: 85 },
    { id: 'focus', score: 82 },
  ],
}
