export type ServiceCategoryId =
  'strength-performance' | 'cardio-endurance' | 'dance-movement' | 'mind-body' | 'coaching-sports';

export interface FitnessService {
  id: string;
  name: string;
  categoryId: ServiceCategoryId;
  shortDescription: string;
  trainingFocus: string;
  imageKey: keyof AssetRegistry['programs'];
  whatsappMessage: string;
}

export interface ProgramCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  imageKey: keyof AssetRegistry['programs'];
  imageAlt: string;
  services: FitnessService[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  category: 'hero' | 'about' | 'program' | 'training' | 'equipment' | 'gallery' | 'cta';
  isAuthenticFacility: boolean;
}

export interface GalleryItem extends ImageAsset {
  id: string;
  title: string;
  caption: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface AssetRegistry {
  hero: {
    athlete: ImageAsset;
  };
  about: {
    grip: ImageAsset;
  };
  programs: {
    strength: ImageAsset;
    cardio: ImageAsset;
    dance: ImageAsset;
    mindBody: ImageAsset;
    coaching: ImageAsset;
  };
  training: {
    personalTraining: ImageAsset;
  };
  equipment: {
    macro: ImageAsset;
    plates: ImageAsset;
  };
  cta: {
    backdrop: ImageAsset;
  };
  contact: {
    entrance: ImageAsset;
  };
  gallery: {
    hasAuthenticFacilityGallery: boolean;
    authenticFacilityNotice: string;
    trainingInMotion: GalleryItem[];
    authenticFacilityImages: GalleryItem[];
  };
}
