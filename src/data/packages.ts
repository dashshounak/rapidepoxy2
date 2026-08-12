import { PackageItem } from '../types';

export const GARAGE_PACKAGES: PackageItem[] = [
  {
    id: 'single-garage',
    name: 'SINGLE GARAGE',
    tagline: 'Precision engineered coating for standard single-car garages.',
    idealFor: 'Standard 1-Car Garages or Compact Workshops',
    estimatedSqFt: '220 - 320 sq ft',
    priceEstimate: 'Custom Quote / From $1,850',
    features: [
      'Industrial diamond grinding surface preparation',
      'High-solids 100% epoxy primer & basecoat',
      'Decorative broadcast flake option included',
      'High-gloss chemical & UV protective topcoat',
      'Professional application by certified technicians',
      'Seamless, easy-maintenance, stain-proof surface',
      '5-Year Limited Bonding & Wear Warranty'
    ],
    isPopular: false
  },
  {
    id: 'double-garage',
    name: 'DOUBLE GARAGE',
    badge: 'MOST POPULAR',
    tagline: 'Our flagship transformation package for standard two-car garages.',
    idealFor: 'Standard 2-Car Garages & Enthusiast Garages',
    estimatedSqFt: '400 - 600 sq ft',
    priceEstimate: 'Custom Quote / From $2,950',
    features: [
      'Full deep diamond grinding & concrete crack repair',
      'Premium heavy-duty 100% solids epoxy coating system',
      'Full-density decorative vinyl flake or metallic option',
      'Dual Polyaspartic heavy-vehicle protective topcoat',
      'Hot-tire pickup & automotive chemical resistance',
      'Professional installation with precision edge trimming',
      'Seamless mirror-gloss showroom finish',
      '10-Year Heavy-Duty Garage Warranty'
    ],
    isPopular: true
  },
  {
    id: 'triple-garage',
    name: 'TRIPLE GARAGE',
    tagline: 'Ultimate multi-bay surface system for large garages and vehicle collections.',
    idealFor: '3-Car+ Garages, Custom Bays & Automotive Collectors',
    estimatedSqFt: '650 - 1,200+ sq ft',
    priceEstimate: 'Custom Quote / From $4,450',
    features: [
      'Full surface preparation & deep oil stain extraction',
      'Commercial-grade ultra-durable epoxy priming base',
      'Custom flake, metallic quartz or solid metallic pigments',
      'Ultra-thick Polyaspartic topcoat with anti-slip option',
      'Professional application for expansive multi-bay floors',
      'Integrated apron and step coating matching',
      'Maximum impact, chemical and vehicle load rating',
      '10-Year Premier Collection Warranty'
    ],
    isPopular: false
  }
];
