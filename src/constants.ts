import { ShoppingBag, Star, ShieldCheck, Clock, Award, Check } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'elara-pedicure',
    name: 'Elara Grand Pedicure Throne',
    category: 'Pedicure Chairs',
    price: '$3,450',
    description: 'The pinnacle of ergonomic luxury, finished in hand-stitched Italian leather with integrated Shiatsu massage.',
    image: 'https://images.unsplash.com/photo-1519415510236-8357ad040446?auto=format&fit=crop&q=80&w=1200',
    features: ['Shiatsu Massage', 'Acetone Resistant', 'Magnetic Jet', 'LED Lighting']
  },
  {
    id: 'zenith-massage',
    name: 'Zenith Pro Massage Table',
    category: 'Massage Tables',
    price: '$2,100',
    description: 'Ultra-silent triple motor system with cloud-mist cushioning for the ultimate therapeutic experience.',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1200',
    features: ['Triple Motor', 'Cloud Cushioning', 'Heating Ready', 'Walnut Base']
  },
  {
    id: 'aura-facial',
    name: 'Aura Cloud Facial Bed',
    category: 'Facial Beds',
    price: '$1,850',
    description: 'Minimalist design meets clinical precision. Perfect for high-end med-spas and aesthetics clinics.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
    features: ['360 Rotation', 'Adjustable Arms', 'Medical Grade Vinyl', 'Quiet Lift']
  },
  {
    id: 'royal-shampoo',
    name: 'Royal Backwash Station',
    category: 'Shampoo Stations',
    price: '$1,250',
    description: 'Tilting ceramic bowl with deep lumbar support and sleek charcoal upholstery.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200',
    features: ['Ceramic Bowl', 'Lumbar Support', 'Easy Clean', 'Modern Profile']
  }
];

export const NAV_LINKS = [
  { label: 'Collection', path: '/collection' },
  { label: 'Projects', path: '/projects' },
  { label: 'B2B/Contract', path: '/b2b' },
  { label: 'About', path: '/about' },
];
