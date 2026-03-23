export type ImpactLevel = 'High' | 'Medium' | 'Low';
export type EffortLevel = 'High' | 'Medium' | 'Low';

export interface BestPractice {
  id: string;
  task: string;
  impact: ImpactLevel;
  effort: EffortLevel;
  category: string;
  description: string;
  howToCheck: string;
  fix: string;
  estimatedSavings?: string;
  leverShortTitle?: string;
}

export interface FrameworkLever {
  id: string;
  title: string;
  shortTitle: string;
  iconName: string;
  color: string;
  points: string[];
  practices: BestPractice[];
}

export interface AwsService {
  id: string;
  name: string;
  size: string;
  isTop: boolean;
  iconName: string;
  practices: BestPractice[];
}

