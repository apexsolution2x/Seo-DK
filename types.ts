
export interface SEOLimits {
  titleCount: number;
  keywordCount: number;
  tagCount: number;
  hashtagCount: number;
}

export interface SEOResult {
  optimizedTitles: string[];
  description: string;
  tags: string[];
  hashtags: string[];
  keywords: string[];
  seoStrategy: string;
}

export enum LoadingStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}
