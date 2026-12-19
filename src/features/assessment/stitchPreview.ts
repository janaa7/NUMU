// Static display examples from Stitch 6469284232446051787. No assessment engine.
export const options = ['never', 'sometimes', 'often', 'always'] as const
export type Answer = (typeof options)[number]
export const questions = Array.from({ length: 15 }, (_, index) => ({
  id: 'preview-' + (index + 1),
  category: index === 3 ? 'category' : null,
  prompt: index === 3 ? 'prompt' : 'placeholder',
  options,
}))
export const exampleResults = {
  overall: 84,
  areas: [
    { id: 'communication', icon: 'forum', percent: 88, tone: 'blue' },
    { id: 'daily', icon: 'sunny', percent: 82, tone: 'gold' },
    { id: 'social', icon: 'diversity_3', percent: 85, tone: 'brown' },
    { id: 'focus', icon: 'eco', percent: 78, tone: 'gold' },
    { id: 'motor', icon: 'pan_tool', percent: 86, tone: 'blue' },
  ],
} as const
