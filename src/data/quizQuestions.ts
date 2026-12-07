import { EcoActivityOption, QuizQuestion } from '../types/waste';

export const ECO_ACTIVITY_OPTIONS: EcoActivityOption[] = [
  {
    type: 'segregated_waste',
    label: 'Segregated Household Waste',
    description: 'Separated wet organic waste, dry recyclables, and hazardous items into distinct bins.',
    defaultPoints: 15,
  },
  {
    type: 'reused_item',
    label: 'Reused or Repurposed an Item',
    description: 'Gave a jar, box, bottle, or cloth bag a second useful life instead of discarding it.',
    defaultPoints: 20,
  },
  {
    type: 'ewaste_dropoff',
    label: 'Authorized E-Waste Drop-Off',
    description: 'Delivered old batteries, cables, or electronics to an authorized e-waste collection point.',
    defaultPoints: 35,
  },
  {
    type: 'community_cleanup',
    label: 'Participated in a Cleanup',
    description: 'Contributed to a campus, neighborhood, park, or local waterway cleanup effort.',
    defaultPoints: 40,
  },
  {
    type: 'composting',
    label: 'Practiced Composting',
    description: 'Composted kitchen peels and plant scraps instead of sending organics to landfill.',
    defaultPoints: 25,
  },
];

export const ECO_MILESTONES = [
  { name: 'Green Starter', minPoints: 0, description: 'Begin logging responsible waste habits.' },
  { name: 'Mindful Sorter', minPoints: 50, description: 'Consistent daily segregation and reuse.' },
  { name: 'Circular Champion', minPoints: 150, description: 'Active composting and zero-waste actions.' },
  { name: 'Eco Steward', minPoints: 300, description: 'Leading community recycling and e-waste care.' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'E-Waste Safety',
    question: 'Why should lithium-ion batteries and old smartphones NEVER be placed in regular household trash?',
    options: [
      'They take up too much space in plastic bags',
      'They can catch fire when compacted and leak toxic heavy metals',
      'They melt into compost too quickly',
      'Garbage trucks do not operate on weekends',
    ],
    correctIndex: 1,
    explanation:
      'Damaged or crushed lithium-ion batteries can spark fires in collection trucks, and e-waste contains lead, mercury, and other hazardous chemicals that require authorized drop-off.',
  },
  {
    id: 'q2',
    category: 'Cardboard & Paper',
    question: 'What is the most important preparation step before placing cardboard boxes into dry recycling?',
    options: [
      'Soak them in water so they weigh more',
      'Paint over shipping labels',
      'Flatten them and keep them clean and dry',
      'Mix them with wet kitchen scraps',
    ],
    correctIndex: 2,
    explanation:
      'Flattening cardboard saves space in bins and trucks, while keeping fibers dry and clean preserves paper quality for recycling.',
  },
  {
    id: 'q3',
    category: 'Organic Waste',
    question: 'Which item should generally be AVOIDED in a basic home kitchen compost bin?',
    options: [
      'Banana and potato peels',
      'Used coffee grounds',
      'Oily meat scraps and plastic stickers',
      'Dry autumn leaves',
    ],
    correctIndex: 2,
    explanation:
      'Meat, heavy oils, and dairy can cause strong odors and attract pests in simple home composters, and plastic produce stickers do not biodegrade.',
  },
  {
    id: 'q4',
    category: 'Plastic Recycling',
    question: 'Why should you empty and lightly rinse a plastic food container before recycling?',
    options: [
      'To change its plastic resin number',
      'To avoid contaminating paper and other recyclables in the bin',
      'To make it heavier for sorting sensors',
      'To turn single-use film into glass',
    ],
    correctIndex: 1,
    explanation:
      'Food residue can spoil entire batches of paper and cardboard in mixed recycling streams. A quick empty and light rinse keeps materials recoverable.',
  },
  {
    id: 'q5',
    category: 'Glass Handling',
    question: 'Which of these items should NOT be mixed with standard glass jars and beverage bottles in a glass bin?',
    options: [
      'Clear jam jars',
      'Green beverage bottles',
      'Ceramic mugs, mirrors, and incandescent lightbulbs',
      'Rinsed sauce bottles',
    ],
    correctIndex: 2,
    explanation:
      'Ceramics, mirrors, and lightbulbs have different melting temperatures and chemical coatings than container glass, which can ruin recycled glass batches.',
  },
  {
    id: 'q6',
    category: 'Metal Recovery',
    question: 'Approximately how much energy does recycling aluminum cans save compared to making new aluminum from raw ore?',
    options: [
      'About 5%',
      'About 20%',
      'Around 95%',
      'No energy savings at all',
    ],
    correctIndex: 2,
    explanation:
      'Recycling aluminum saves roughly 95% of the energy required to extract and refine new aluminum from virgin bauxite ore.',
  },
  {
    id: 'q7',
    category: 'Local Rules',
    question: 'Is every plastic, glass, or paper item guaranteed to be accepted by every local recycling facility?',
    options: [
      'Yes, all cities use identical recycling machines',
      'No—acceptance varies by local municipality and sorting facility capabilities',
      'Yes, as long as it has any recycling symbol printed on it',
      'Only on Mondays',
    ],
    correctIndex: 1,
    explanation:
      'Recycling infrastructure differs significantly from city to city. Always check local municipal guidelines alongside smart sorting recommendations.',
  },
];

export const DAILY_ECO_TIPS: string[] = [
  'Carry a reusable cloth bag and steel water bottle—the cleanest waste is the waste never created.',
  'Always tape the terminals of loose batteries before taking them to an authorized e-waste drop-off.',
  'Flatten every cardboard delivery box before recycling so collection bins fit up to 3x more material.',
  'Peel plastic stickers off fruits and vegetables before placing peels in your compost caddy.',
  'Keep one clean scrap-paper tray near your printer to reuse single-sided sheets for notes.',
  'Rinse and air-dry plastic jars before sorting so food residue does not contaminate paper recyclables.',
  'Never put ceramic mugs or drinking glasses inside bottle-glass recycling bins—they melt differently.',
];
