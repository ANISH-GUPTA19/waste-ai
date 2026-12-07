import { DisposalGuideItem, WasteCategoryId } from '../types/waste';

export const DISPOSAL_GUIDES: DisposalGuideItem[] = [
  {
    categoryId: 'plastic',
    categoryName: 'Plastic',
    description:
      'Synthetic polymer packaging and items ranging from rigid PET bottles (#1) and HDPE jugs (#2) to thin films and multi-layer wrappers.',
    commonExamples: [
      'PET water & beverage bottles (#1)',
      'HDPE detergent & milk jugs (#2)',
      'PP food tubs & bottle caps (#5)',
      'Plastic carrier bags & snack wrappers',
    ],
    recyclableInSuitableFacilities: true,
    recyclabilityNote:
      'Rigid plastics (#1, #2, #5) are widely accepted in suitable recycling facilities, whereas thin films, foam (#6), and multi-layer wrappers often are not accepted curbside. Always verify local municipality rules.',
    preparationSteps: [
      'Identify the resin code triangle on the bottom if available.',
      'Empty liquids and lightly rinse food residue to prevent contaminating paper or other recyclables.',
      'Separate recyclable rigid plastics from non-recyclable multi-layer pouches.',
      'Allow containers to drain and dry before placing them in dry collection.',
    ],
    correctDisposalMethod:
      'Place clean, accepted rigid plastics in your dry recycling bin. Keep unaccepted films or dirty plastics in residual waste or specialized drop-off bins where available.',
    reuseIdeas: [
      'Repurpose sturdy bottles as seedling planters or drip-irrigation funnels.',
      'Use clean rigid tubs for organizing screws, stationery, or pantry dry goods.',
      'Switch to refillable bottles to reduce single-use plastic volume.',
    ],
    environmentalImpact:
      'Plastics can persist in ecosystems for centuries and break into microplastics. Proper sorting and recycling reduce virgin petroleum demand and prevent waterway litter.',
    safetyPrecautions: [
      'Never burn plastic waste—burning releases toxic dioxins and hazardous fumes.',
      'Containers that held motor oil, pesticides, or harsh chemicals must not enter household recycling.',
    ],
  },
  {
    categoryId: 'paper',
    categoryName: 'Paper',
    description:
      'Wood-pulp fiber sheets used for printing, reading, writing, and light packaging.',
    commonExamples: [
      'Notebooks & printer paper',
      'Newspapers & magazines',
      'Clean paper envelopes & flyers',
      'Clean kraft paper bags',
    ],
    recyclableInSuitableFacilities: true,
    recyclabilityNote:
      'Clean, dry paper is widely recyclable in standard paper-recovery facilities. Grease-stained, wet, laminated, or thermal receipt paper usually cannot be pulped with regular paper.',
    preparationSteps: [
      'Keep paper completely clean and dry—moisture and oil ruin fiber recovery.',
      'Separate contaminated items (greasy pizza liners, used tissues) from clean paper.',
      'Remove plastic window films, large binder clips, or spiral metal bindings when practical.',
    ],
    correctDisposalMethod:
      'Bundle or place clean, dry paper in the dry paper recycling stream. Food-soiled napkins or tissues belong in organic compost (if unbleached/unchemical) or general waste per local guidance.',
    reuseIdeas: [
      'Use single-sided printed sheets as scratch notepads for students and desks.',
      'Shred clean paper for packaging cushion or brown carbon bedding in home compost.',
      'Donate intact textbooks or magazines to community libraries.',
    ],
    environmentalImpact:
      'Recycling paper saves trees, lowers water and energy consumption compared to virgin pulp manufacturing, and avoids methane emissions from paper decomposing in landfills.',
    safetyPrecautions: [
      'Shred confidential documents before recycling to protect personal privacy.',
      'Keep stored paper stacks away from damp areas and open ignition sources.',
    ],
  },
  {
    categoryId: 'cardboard',
    categoryName: 'Cardboard',
    description:
      'Heavy-duty corrugated boxes and paperboard cartons used for shipping, storage, and retail packaging.',
    commonExamples: [
      'E-commerce shipping boxes',
      'Cereal & dry-food paperboard cartons',
      'Shoe boxes & moving cartons',
      'Clean paper egg cartons',
    ],
    recyclableInSuitableFacilities: true,
    recyclabilityNote:
      'Clean, dry corrugated cardboard is one of the highest-value fiber recyclables in suitable facilities. Wax-coated boxes and grease-soaked food boxes are typically excluded.',
    preparationSteps: [
      'Flatten every cardboard box completely to save bin and collection truck space.',
      'Remove excessive plastic packing tape, foam inserts, and shipping labels where practical.',
      'Keep cardboard dry—wet or moldy cardboard loses fiber strength.',
    ],
    correctDisposalMethod:
      'Place flattened, dry cardboard into the designated cardboard or dry paper recycling bin. Tear off grease-soaked sections of food boxes before recycling the clean parts.',
    reuseIdeas: [
      'Reuse sturdy shipping boxes for moving, storage, or parcel returns.',
      'Use clean plain cardboard as weed-barrier sheet mulch in home gardens.',
      'Create DIY drawer dividers, craft models, or school project boards.',
    ],
    environmentalImpact:
      'Flattening and recycling cardboard reduces landfill bulk, cuts transport emissions through compact loads, and allows fibers to be remanufactured multiple times.',
    safetyPrecautions: [
      'Watch for sharp heavy-duty metal staples on large appliance cartons.',
      'Use safe cutting tools when breaking down thick double-walled boxes.',
    ],
  },
  {
    categoryId: 'glass',
    categoryName: 'Glass',
    description:
      'Silica-based rigid containers and bottles that can be melted and reformed repeatedly in suitable glass-processing facilities.',
    commonExamples: [
      'Jam, pickle, & sauce jars',
      'Beverage bottles',
      'Cosmetic glass bottles',
      'Broken container glass (requires wrapping)',
    ],
    recyclableInSuitableFacilities: true,
    recyclabilityNote:
      'Container glass (bottles and jars) is widely recyclable in dedicated glass facilities, though some regions require color sorting or drop-off centers. Mirrors, Pyrex, ceramics, and lightbulbs have different melting points and must NOT be mixed with bottle glass.',
    preparationSteps: [
      'Empty contents and give jars/bottles a quick rinse.',
      'Remove metal lids (recycle separately if accepted) and keep glass separate from general waste.',
      'Never mix window glass, ceramic mugs, or incandescent bulbs with container glass.',
    ],
    correctDisposalMethod:
      'Place intact bottles and jars into designated glass collection bins or local bottle banks. Check local municipal rules for broken glass handling.',
    reuseIdeas: [
      'Sterilize and reuse glass jars for bulk dry-food storage, spices, or overnight oats.',
      'Use narrow bottles as flower vases or reusable water carafes.',
    ],
    environmentalImpact:
      'Recycling glass lowers furnace temperatures and reduces sand mining, conserving natural habitats and energy.',
    safetyPrecautions: [
      'Handle broken glass with thick gloves and a broom/dustpan—never bare hands.',
      'Wrap broken glass securely in thick cardboard or newspaper and label it clearly before disposal so sanitation workers are not injured.',
    ],
  },
  {
    categoryId: 'metal',
    categoryName: 'Metal',
    description:
      'Ferrous and non-ferrous packaging and scrap such as aluminum cans, steel food tins, and clean household metal.',
    commonExamples: [
      'Aluminum soda & beverage cans',
      'Steel/tin soup & vegetable cans',
      'Clean aluminum foil trays',
      'Metal jar lids & bottle caps',
    ],
    recyclableInSuitableFacilities: true,
    recyclabilityNote:
      'Aluminum and steel cans are highly sought-after recyclables in most recycling facilities. Pressurized aerosol cans, paint tins, and scrap electronics require local hazardous or special-stream verification.',
    preparationSteps: [
      'Empty and rinse food cans so odors and pests do not attract.',
      'Bunch small clean aluminum foil pieces into a golf-ball-sized ball if accepted locally so sorting machines detect it.',
      'Keep metal cans separate from wet organic waste.',
    ],
    correctDisposalMethod:
      'Deposit clean cans and accepted scrap metal in approved dry recycling or scrap-metal collection centers.',
    reuseIdeas: [
      'Smooth-edged tin cans make durable desk pen holders or herb planters (with drainage holes).',
      'Collect metal bottle caps for school art or STEM craft workshops.',
    ],
    environmentalImpact:
      'Recycling aluminum uses roughly 95% less energy than refining virgin bauxite ore, making metal recovery one of the highest-impact climate actions.',
    safetyPrecautions: [
      'Watch out for razor-sharp edges on opened tin cans—tuck lids inside the can before placing in bins.',
      'Never crush or puncture pressurized aerosol canisters or fuel cylinders.',
    ],
  },
  {
    categoryId: 'organic',
    categoryName: 'Organic Waste',
    description:
      'Biodegradable kitchen scraps and yard trimmings that can decompose naturally into nutrient-rich compost.',
    commonExamples: [
      'Vegetable & fruit peels',
      'Coffee grounds & loose tea leaves',
      'Crushed eggshells',
      'Dry leaves & small garden trimmings',
    ],
    recyclableInSuitableFacilities: false,
    recyclabilityNote:
      'Organic waste is compostable rather than factory-recyclable. Check whether your city offers curbside green-waste collection or set up backyard/balcony composting.',
    preparationSteps: [
      'Separate wet food scraps from plastic bags, stickers, and cutlery at the kitchen source.',
      'Balance "greens" (nitrogen-rich kitchen scraps) with "browns" (dry leaves, shredded plain paper) in home compost.',
      'Avoid adding meat, dairy, oils, or pet waste to simple home compost bins to prevent odors and pests.',
    ],
    correctDisposalMethod:
      'Place segregated organic scraps in a home compost bin, community composter, or municipal wet-waste collection bin.',
    reuseIdeas: [
      'Turn finished compost into dark, crumbly fertilizer for potted plants and gardens.',
      'Regrow scallions, basil, or lettuce bases in water before composting.',
      'Use dried citrus peels for natural household vinegar cleaners.',
    ],
    environmentalImpact:
      'When organic waste is buried in oxygen-starved landfills, it produces methane—a potent greenhouse gas. Composting locks nutrients back into soil instead.',
    safetyPrecautions: [
      'Use a breathable, covered kitchen caddy to avoid fruit flies and mold spores.',
      'Wash hands thoroughly after turning compost piles.',
    ],
  },
  {
    categoryId: 'ewaste',
    categoryName: 'E-Waste',
    description:
      'Discarded electrical and electronic devices, batteries, power cords, and gadgets containing valuable metals and hazardous substances.',
    commonExamples: [
      'Old mobile phones & tablets',
      'Lithium-ion batteries & power banks',
      'Chargers, USB cables, & headphones',
      'Keyboards, mice, & small appliances',
    ],
    recyclableInSuitableFacilities: false,
    recyclabilityNote:
      'E-waste requires specialized, authorized e-waste collection and recycling centers—NEVER place batteries or electronics into ordinary household trash or standard curbside recycling bins.',
    preparationSteps: [
      'Back up personal data and perform a factory reset on phones, laptops, or storage devices.',
      'Remove loose batteries if safely removable and tape over battery terminals with clear or electrical tape.',
      'Keep intact devices dry and avoid smashing screens or circuit boards.',
    ],
    correctDisposalMethod:
      'Deliver all e-waste to an authorized e-waste drop-off point, retailer take-back program, or municipal hazardous waste collection drive.',
    reuseIdeas: [
      'Donate working older phones or laptops to local schools or community digital literacy centers.',
      'Keep standardized USB-C chargers and cables as spares instead of buying duplicates.',
      'Replace batteries on slow devices to extend their useful life.',
    ],
    environmentalImpact:
      'Electronics contain lead, mercury, cadmium, and flame retardants that poison groundwater if landfilled, alongside recoverable gold, copper, and rare-earth metals.',
    safetyPrecautions: [
      'NEVER throw lithium-ion batteries in regular bins—crushing them in garbage trucks can cause dangerous fires.',
      'Do not attempt to open, burn, or melt circuit boards or swollen batteries.',
      'If a battery looks swollen or hot, store it in a cool, non-flammable container away from combustibles and take it promptly to a hazardous drop-off center.',
    ],
  },
];

export const DISPOSAL_GUIDE_BY_ID: Record<WasteCategoryId, DisposalGuideItem> =
  DISPOSAL_GUIDES.reduce(
    (acc, guide) => {
      acc[guide.categoryId] = guide;
      return acc;
    },
    {} as Record<WasteCategoryId, DisposalGuideItem>
  );
