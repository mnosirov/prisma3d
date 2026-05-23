export interface TextSegment {
  text: string;
  className?: string;
}

export interface FeatureCardData {
  id: string;
  title: string;
  number?: string;
  iconUrl?: string;
  videoUrl?: string;
  checklist?: string[];
  linkText?: string;
  linkHref?: string;
}
