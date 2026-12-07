import { WasteCategoryId } from '../../types/waste';

export interface AssistantReply {
  answer: string;
  matchedTopic: string;
  relatedCategoryId?: WasteCategoryId;
  relatedCategoryLabel?: string;
  precaution?: string;
}

export interface AssistantProvider {
  readonly modeLabel: string;
  ask: (question: string) => Promise<AssistantReply>;
}

interface KnowledgeEntry {
  id: string;
  topic: string;
  keywords: string[];
  answer: string;
  relatedCategoryId?: WasteCategoryId;
  relatedCategoryLabel?: string;
  precaution?: string;
}

export const SUGGESTED_ASSISTANT_QUESTIONS: string[] = [
  'How do I dispose of a plastic bottle?',
  'Can cardboard be recycled?',
  'What should I do with an old mobile phone?',
  'How do I compost kitchen waste?',
  'Is broken glass safe to put in regular recycling?',
  'Can metal cans be recycled?',
];

const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'plastic-bottle',
    topic: 'Plastic Bottles & Packaging',
    keywords: ['plastic', 'bottle', 'pet', 'hdpe', 'wrapper', 'container', 'jug', 'polythene'],
    answer:
      'Empty and lightly rinse plastic bottles or rigid containers (#1 PET, #2 HDPE, #5 PP) and let them drain before placing them in your dry recycling bin. Keep thin plastic bags and multi-layer snack wrappers separate, as many municipal facilities do not accept flexible films.',
    relatedCategoryId: 'plastic',
    relatedCategoryLabel: 'Plastic Disposal Guide',
    precaution: 'Never burn plastic waste and verify accepted resin codes with your local collection rules.',
  },
  {
    id: 'cardboard',
    topic: 'Cardboard Recycling',
    keywords: ['cardboard', 'box', 'carton', 'shipping', 'amazon', 'corrugated', 'pizza'],
    answer:
      'Yes, clean and dry corrugated cardboard can usually be recycled in suitable facilities. Flatten boxes completely to save collection space, remove excessive plastic tape or foam inserts, and tear away any grease-soaked sections (such as oily pizza box bottoms) before recycling the clean parts.',
    relatedCategoryId: 'cardboard',
    relatedCategoryLabel: 'Cardboard Disposal Guide',
    precaution: 'Wet or moldy cardboard loses fiber quality and is typically rejected.',
  },
  {
    id: 'paper',
    topic: 'Paper & Notebooks',
    keywords: ['paper', 'newspaper', 'notebook', 'magazine', 'receipt', 'tissue', 'napkin'],
    answer:
      'Keep clean office paper, notebooks, and newspapers dry and flat in the paper recycling stream. Reuse single-sided sheets as scratch pads first! Food-soiled paper napkins, tissues, and thermal receipts usually cannot be recycled as standard paper.',
    relatedCategoryId: 'paper',
    relatedCategoryLabel: 'Paper Disposal Guide',
    precaution: 'Shred sensitive documents before placing paper in community recycling.',
  },
  {
    id: 'ewaste',
    topic: 'Mobile Phones, Batteries & E-Waste',
    keywords: [
      'phone',
      'mobile',
      'battery',
      'batteries',
      'charger',
      'cable',
      'laptop',
      'electronic',
      'e-waste',
      'ewaste',
      'power bank',
    ],
    answer:
      'Back up your data, factory-reset the device, and deliver old phones, chargers, cables, and batteries to an authorized e-waste collection center or retailer take-back program. Working phones can also be donated to schools or community centers.',
    relatedCategoryId: 'ewaste',
    relatedCategoryLabel: 'E-Waste Disposal Guide',
    precaution:
      'NEVER throw batteries or electronics into household trash—crushed lithium-ion batteries can ignite fires and leak toxic heavy metals.',
  },
  {
    id: 'compost',
    topic: 'Composting Kitchen & Organic Waste',
    keywords: ['compost', 'organic', 'kitchen', 'food', 'peel', 'vegetable', 'fruit', 'coffee', 'wet waste'],
    answer:
      'Collect fruit and vegetable peels, coffee grounds, tea leaves, and crushed eggshells in a covered kitchen caddy. Layer these moist "greens" with dry "browns" like autumn leaves or shredded plain paper in a breathable compost bin, and turn occasionally so air circulates.',
    relatedCategoryId: 'organic',
    relatedCategoryLabel: 'Organic Waste Disposal Guide',
    precaution: 'Avoid meat, oily foods, dairy, and produce stickers in basic home composters.',
  },
  {
    id: 'glass',
    topic: 'Glass Bottles, Jars & Broken Glass',
    keywords: ['glass', 'jar', 'broken', 'mirror', 'ceramic', 'bulb', 'lightbulb'],
    answer:
      'Empty and rinse intact glass bottles and jars, remove metal lids, and place them into designated glass collection bins. Reuse clean jars for kitchen storage when possible! Do not mix ceramic mugs, mirrors, or lightbulbs with container glass.',
    relatedCategoryId: 'glass',
    relatedCategoryLabel: 'Glass Disposal Guide',
    precaution:
      'If glass is broken, wear thick gloves, sweep shards up carefully, wrap them in heavy cardboard or newspaper, and label the bundle clearly to protect waste workers.',
  },
  {
    id: 'metal',
    topic: 'Metal Cans & Aluminum',
    keywords: ['metal', 'can', 'aluminum', 'tin', 'steel', 'foil', 'scrap'],
    answer:
      'Rinse food and beverage cans, keep them dry, and place them in approved metal or dry recycling collection. Recycling aluminum saves roughly 95% of the energy needed to refine new metal from raw ore.',
    relatedCategoryId: 'metal',
    relatedCategoryLabel: 'Metal Disposal Guide',
    precaution: 'Tuck sharp tin lids inside the can and never puncture pressurized aerosol canisters.',
  },
  {
    id: 'reuse',
    topic: 'Reuse & Waste Reduction Tips',
    keywords: ['reuse', 'reduce', 'tips', 'zero waste', 'habit', 'sustainable'],
    answer:
      'Before recycling, ask whether an item can be reused safely: glass jars make great pantry containers, cardboard boxes organize storage, and single-sided paper becomes scratch pads. Carrying a reusable bag and bottle prevents single-use waste altogether.',
  },
];

class LocalRuleBasedAssistant implements AssistantProvider {
  public readonly modeLabel = 'Local Knowledge Assistant (Rule-Based)';

  public async ask(question: string): Promise<AssistantReply> {
    const normalized = question.trim().toLowerCase();

    if (!normalized) {
      return {
        answer: 'Please enter a waste disposal or recycling question, or select one of the suggested prompts.',
        matchedTopic: 'Prompt Required',
      };
    }

    let bestEntry: KnowledgeEntry | null = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_ENTRIES) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (normalized.includes(kw)) {
          score += kw.includes(' ') ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore > 0) {
      return {
        answer: bestEntry.answer,
        matchedTopic: bestEntry.topic,
        relatedCategoryId: bestEntry.relatedCategoryId,
        relatedCategoryLabel: bestEntry.relatedCategoryLabel,
        precaution: bestEntry.precaution,
      };
    }

    return {
      answer:
        'I currently answer questions from a curated local waste-segregation knowledge base covering Plastic, Paper, Cardboard, Glass, Metal, Organic Waste, and E-Waste. Try asking about a specific item (such as "plastic bottle", "cardboard", "old phone", or "kitchen compost"), or browse the full Disposal Guide.',
      matchedTopic: 'Unsupported / General Query',
      precaution: 'Always check your local municipality or campus guidelines for specialized materials.',
    };
  }
}

export const wasteAssistant: AssistantProvider = new LocalRuleBasedAssistant();
