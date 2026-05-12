
// Simplified AI service - Traditional ranking only
export type AIModel = 'traditional';

export interface AIModelConfig {
  id: AIModel;
  name: string;
  provider: 'internal';
  supportsVision: boolean;
  description: string;
  costTier: 'free';
}

export const AI_MODELS: AIModelConfig[] = [
  {
    id: 'traditional',
    name: 'Traditional Algorithm',
    provider: 'internal',
    supportsVision: false,
    description: 'Built-in candidate ranking algorithm',
    costTier: 'free'
  }
];

export interface AIRankingRequest {
  candidates: any[];
  job: any;
  criteria: any;
  model: AIModel;
}

export interface AIRankingResponse {
  model: AIModel;
  rankings: any[];
  insights: string[];
  processingTime: number;
  confidence: number;
}

// Mock function for traditional ranking
export const callAIRanking = async (request: AIRankingRequest): Promise<AIRankingResponse> => {
  console.log(`Using traditional ranking algorithm`);
  
  const startTime = Date.now();
  
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const processingTime = Date.now() - startTime;
  
  return {
    model: 'traditional',
    rankings: request.candidates,
    insights: [
      'Traditional algorithm considers skills, experience, and location match',
      'Scoring based on configurable criteria weights',
      'Provides consistent and transparent ranking methodology'
    ],
    processingTime,
    confidence: 85
  };
};

// Remove vision analysis function as it's no longer needed
export const analyzeResumeWithVision = async (): Promise<any> => {
  throw new Error('Resume analysis not available in traditional mode');
};
