import { FinishOption } from '../types';

export const FINISHES: FinishOption[] = [
  {
    id: 'charcoal-stealth',
    name: 'Stealth Charcoal Flake',
    category: 'Charcoal',
    hexColor: '#30332E',
    secondaryHex: '#121312',
    accentHex: '#777A72',
    description: 'Deep midnight charcoal base with silver and black metallic flakes. Sleek, tactical, and hides everyday dirt effortlessly.',
    flakeType: '1/4" Vinyl Micro-Flake',
    shineLevel: 'High-Gloss Mirror',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'graphite-matrix',
    name: 'Graphite Performance',
    category: 'Graphite',
    hexColor: '#20221F',
    secondaryHex: '#3F423C',
    accentHex: '#D8D5C9',
    description: 'Industrial graphite grey matrix with subtle white quartz highlights. The gold standard for modern automotive showrooms.',
    flakeType: 'Full-Coverage Flake Matrix',
    shineLevel: 'High-Gloss Satin Hybrid',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'olive-rapide',
    name: 'Rapide Olive Signature',
    category: 'Olive',
    hexColor: '#3F4A32',
    secondaryHex: '#293021',
    accentHex: '#B39A62',
    description: 'Our iconic brand signature finish. Deep tactical olive green with muted brass metallic highlights and dark graphite flakes.',
    flakeType: 'Custom Rapidepoxy Blend',
    shineLevel: 'Ultra High-Gloss Metallic',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'slate-industrial',
    name: 'Slate Concrete Precision',
    category: 'Slate',
    hexColor: '#535750',
    secondaryHex: '#2B2D2A',
    accentHex: '#F2F0E8',
    description: 'Clean stone grey aesthetic inspired by luxury European auto workshops. Refined, bright, and easy to inspect car undercarriages.',
    flakeType: 'Medium Density Quartz',
    shineLevel: 'High-Gloss Wet Look',
    imageUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sandstone-luxury',
    name: 'Warm Sandstone Quartz',
    category: 'Sandstone',
    hexColor: '#8C8270',
    secondaryHex: '#524B3E',
    accentHex: '#D8D5C9',
    description: 'A rich warm stone finish blending soft brass, sandstone pigments, and dark granite granules for a classic luxury look.',
    flakeType: 'Natural Mineral Granule',
    shineLevel: 'Satin Protective Seal',
    imageUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'custom-metallic',
    name: 'Liquid Brass Metallic',
    category: 'Custom',
    hexColor: '#B39A62',
    secondaryHex: '#293021',
    accentHex: '#F2F0E8',
    description: 'Bespoke 3D metallic liquid epoxy with swirling brass and dark graphite clouds. Completely unique visual depth on every floor.',
    flakeType: '3D Metallic Pigment Flow',
    shineLevel: 'Ultra High-Gloss Liquid Metal',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
  }
];

export const finishOptions = FINISHES;

