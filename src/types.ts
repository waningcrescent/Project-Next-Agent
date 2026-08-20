/**
 * Unilever Project NEXT — Signal-to-Shelf Agent
 * Global Type Definitions
 */

export type ProductCategory = 
  | 'Foods & Nutrition'
  | 'Ice Cream'
  | 'Home Care'
  | 'Personal Care'
  | 'Hair Care'
  | 'Premium / Wellness';

export interface BrandReference {
  id: string;
  name: string;
  category: ProductCategory;
  subCategories: string[];
  tagline: string;
  geographicFootprint: string;
  primaryMarkets: string[];
  keyStrengths: string;
  notes?: string;
  toneDescription: string;
}

export interface GeoMentionBreakdown {
  country: string;
  sharePercent: number;
  mentionCount?: number;
}

export interface UpcomingEvent {
  title: string;
  country: string;
  date: string;
  description: string;
  categoryRelevance?: string;
}

export interface SignalInput {
  trendTitle: string;
  trendDescription: string;
  timeSeries: number[]; // e.g. [1200, 2400, 5800, 14200, 31000]
  timeUnit?: string; // e.g. 'Weeks', 'Days', 'Hours'
  geoBreakdown?: GeoMentionBreakdown[];
  spreadDiversity?: 'organic_broad' | 'single_cluster' | 'niche_community';
  spreadNotes?: string;
  upcomingEvents?: UpcomingEvent[];
}

export type MomentumLevel = 'HIGH' | 'MODERATE' | 'LOW';

export interface SpreadDiversityMetrics {
  diversityIndex: number; // 0 - 100
  clusterCount: number;
  dominantSharePercent: number;
  entropyScore: number; // Shannon Entropy 0 - 3.0
  geoConcentrationHHI: number; // Herfindahl-Hirschman Index 0 - 1.0
  channelBreakdown: { channel: string; sharePercent: number; volumeEstimate: number }[];
  dispersionClassification: 'Broad Multi-Cluster' | 'Niche Community Cluster' | 'Single-Node Spike' | 'Organic Viral Multi-Regional';
  organicConfidenceLevel: 'HIGH' | 'MODERATE' | 'LOW';
  spreadAnalysis: string;
}

export interface Stage1Momentum {
  timeSeries: number[];
  latestValue: number;
  previousValue: number;
  velocity: number;
  previousVelocity: number;
  acceleration: number;
  accelerationTrend: number[];
  momentumLevel: MomentumLevel;
  spreadDiversity: string;
  spreadMetrics?: SpreadDiversityMetrics;
  proceedsToStage2: boolean;
  missingGeoFlag?: string;
  reasoning: string;
  statusText: string;
}

export interface BrandScore {
  brandId: string;
  brandName: string;
  category: ProductCategory;
  tonalFit: number; // 0-10
  geoFit: number;   // 0-10
  combinedScore: number; // (tonalFit * 0.5) + (geoFit * 0.5)
  tonalRationale: string;
  geoRationale: string;
  flagGeoMismatch?: boolean;
  geoMismatchNote?: string;
}

export interface Stage2Routing {
  pass1: {
    selectedCategories: { category: ProductCategory; reason: string }[];
    excludedCategories: { category: ProductCategory; reason: string }[];
    namedExceptions?: { brandName: string; reason: string }[];
  };
  pass2: {
    evaluatedBrands: BrandScore[];
    winnerBrand: BrandReference;
    runnerUpBrand?: BrandReference;
    routingConflict: boolean;
    routingConflictNote?: string;
    humanConfirmedBrandId?: string;
    humanConfirmationTimestamp?: string;
    missingGeoFlag?: string;
  };
  reasoningSummary: string;
}

export interface Stage3Calendar {
  isReactiveOnly: boolean;
  checkedGeography: string[];
  matchedEvents: {
    event: UpcomingEvent;
    brandFitRationale: string;
    recommendedAction: string;
  }[];
  standbyRecommendation: string;
  reasoning: string;
}

export type CreativeConceptType = 
  | 'Humor'
  | 'Emotionally Resonant'
  | 'Visually-Led'
  | 'Tagline-Forward'
  | 'Minimal / Understated';

export interface CreativeConcept {
  id: number;
  type: CreativeConceptType;
  label: string;
  headline?: string;
  copy: string;
  visualDescription?: string;
  taglineUsed?: string;
  wordCount: number;
  adheresToLimit: boolean;
}

export interface Stage4Creative {
  brandName: string;
  tagline: string;
  concepts: CreativeConcept[];
  strongestRecommendationId: number;
  strongestReasoning: string;
  humanSelectedConceptId?: number;
  isHumanOverridden?: boolean;
  humanSelectionTimestamp?: string;
  humanNotes?: string;
}

export interface MarketLocalizationBrief {
  market: string;
  rank: number;
  rationale: string;
  culturalContext: string;
  languageDialectNotes: string;
  knownSensitivities: string;
  openQuestions: string[];
  humanAnswer?: string;
  finalizedCopy?: string;
  adaptationNotes?: string;
}

export interface Stage5Localization {
  candidateMarkets: MarketLocalizationBrief[];
  humanCheckpointStatus: 'AWAITING_HUMAN_INPUT' | 'HUMAN_INPUT_PROVIDED';
  humanInputPrompt: string;
  humanAnswersProvided?: Record<string, string>;
  finalizedLocalizedCopies?: {
    market: string;
    conceptIdRef: number;
    localizedCopy: string;
    humanInputAttribution: string;
    culturalRationale: string;
  }[];
}

export type ComplianceCheckStatus = 'PASS' | 'FAIL' | 'NEEDS_HUMAN_REVIEW';

export interface ComplianceLayerCheck {
  layerName: string;
  status: ComplianceCheckStatus;
  flags: string[];
  reasoning: string;
}

export interface Stage6Compliance {
  layer1LegalIP: ComplianceLayerCheck;
  layer2BrandToneSafety: ComplianceLayerCheck;
  layer3CulturalRegional: ComplianceLayerCheck;
  layer4RegulatoryClaims: ComplianceLayerCheck;
  summaryStatus: ComplianceCheckStatus;
  overallReasoning: string;
}

export interface Stage7Approval {
  candidateMarkets: string[];
  closingDeclaration: string; // "Recommendation assembled across markets [list]. Awaiting human sign-off before publication in any market."
  isApproved: boolean;
  approvalRecord?: {
    signerName: string;
    signerRole: string;
    notes: string;
    timestamp: string;
    approvedMarkets: string[];
  };
}

export interface SignalReport {
  id: string;
  createdAt: string;
  input: SignalInput;
  stage1: Stage1Momentum;
  stage2?: Stage2Routing;
  stage3?: Stage3Calendar;
  stage4?: Stage4Creative;
  stage5?: Stage5Localization;
  stage6?: Stage6Compliance;
  stage7?: Stage7Approval;
  rawMarkdownReport: string;
  executionStatus: 'COMPLETED' | 'STOPPED_AT_STAGE_1' | 'AWAITING_LOCALIZATION_INPUT';
}
