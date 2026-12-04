export interface IndustryChallenge {
  title: string;
  detail: string;
}

export interface Industry {
  name: string;
  slug: string;
  icon: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  overview: string;
  challenges: IndustryChallenge[];
  solutions: string[];
  capabilities: string[];
  outcomes: string[];
}

export const industries: Industry[];