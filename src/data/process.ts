import { ProcessStep } from '../types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'INSPECT',
    subtitle: 'Slab Evaluation & Testing',
    description: 'We perform deep moisture testing, concrete hardness checks, and slab profile assessment to determine optimal bonding requirements.',
    keyAction: 'Moisture & Hardness Inspection',
    duration: 'Step 1 — Day 1 Morning'
  },
  {
    number: '02',
    title: 'PREPARE',
    subtitle: 'Industrial Diamond Grinding',
    description: 'Our planetary diamond grinder removes old paints, sealers, and opens concrete pores (CSP 2-3 profile). Cracks & divots are structural-repaired.',
    keyAction: 'HEPA Dustless Grinding & Crack Filling',
    duration: 'Step 2 — Day 1 Midday'
  },
  {
    number: '03',
    title: 'COAT',
    subtitle: '100% Solids Epoxy Base Coat',
    description: 'We squeegee and back-roll deep penetrating 100% solids industrial epoxy base primer that fuses mechanically into the concrete pores.',
    keyAction: 'High-Solids Base Fusion Coating',
    duration: 'Step 3 — Day 1 Afternoon'
  },
  {
    number: '04',
    title: 'FINISH',
    subtitle: 'Broadcast Flakes or Metallic Pigment',
    description: 'We broadcast decorative vinyl flakes to 100% rejection or lay down 3D metallic liquid art. Excess flake is scraped smooth and vacuumed.',
    keyAction: 'Full Broadcast & Precision Scraping',
    duration: 'Step 4 — Day 1 Late / Day 2'
  },
  {
    number: '05',
    title: 'REVEAL',
    subtitle: 'Polyaspartic Seal & Showroom Handover',
    description: 'A heavy-duty clear polyaspartic topcoat is applied for ultimate chemical, UV, and hot-tire protection. Cures for foot traffic in 24 hrs.',
    keyAction: 'UV-Proof Topcoat & Final Handover',
    duration: 'Step 5 — Ready to Drive in 48 Hours'
  }
];
