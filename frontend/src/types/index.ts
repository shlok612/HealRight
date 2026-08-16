export type VerdictType = 
  | 'SUPPORTED'
  | 'MOSTLY_SUPPORTED'
  | 'PARTIALLY_SUPPORTED'
  | 'INSUFFICIENT_EVIDENCE'
  | 'NOT_SUPPORTED'
  | 'CONTRADICTED'
  | 'CONTEXT_REQUIRED';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export type StanceType = 'SUPPORTS' | 'CONTRADICTS' | 'NEUTRAL' | 'UNCERTAIN';

export type EvidenceRelation = 
  | 'DIRECTLY_SUPPORTS'
  | 'DIRECTLY_CONTRADICTS'
  | 'DOES_NOT_DIRECTLY_ADDRESS'
  | 'INDIRECT_CONTEXTUAL';

export type ClaimType = 
  | 'PREVENTION'
  | 'TREATMENT'
  | 'CURE'
  | 'DIAGNOSIS'
  | 'CAUSE'
  | 'RISK'
  | 'SAFETY'
  | 'SIDE_EFFECT'
  | 'DOSAGE'
  | 'REPLACEMENT_OF_TREATMENT'
  | 'NUTRITION'
  | 'GENERAL_WELLNESS';

export type EvidenceType = 
  | 'SYSTEMATIC_REVIEW'
  | 'META_ANALYSIS'
  | 'CLINICAL_GUIDELINE'
  | 'RANDOMIZED_CONTROLLED_TRIAL'
  | 'CLINICAL_TRIAL'
  | 'OBSERVATIONAL_STUDY'
  | 'CASE_REPORT'
  | 'LABORATORY_STUDY'
  | 'ANIMAL_STUDY'
  | 'MECHANISTIC_STUDY'
  | 'EXPERT_OPINION'
  | 'GENERAL_ARTICLE';

export type Directness = 'DIRECT' | 'INDIRECT' | 'WEAKLY_RELATED' | 'NOT_RELEVANT';

export type LanguageCode = 'en' | 'hi' | 'or';

export interface EvidenceItem {
  id: string;
  title: string;
  authors: string;
  journal_or_publisher: string;
  publication_year: number;
  url: string;
  doi_or_pmid?: string;
  abstract_snippet: string;
  source_type: string;
  stance: StanceType;
  relation: EvidenceRelation;
  evidence_type: EvidenceType;
  directness: Directness;
  source_authority_score: number;
  claim_relevance_score: number;
  credibility_grade: string;
  credibility_score: number;
  study_type?: string;
}

export interface ScoringFactor {
  factor_name: string;
  impact: number;
  rationale: string;
}

export interface DoctorQuestion {
  id: string;
  category: string;
  question: string;
  clinical_context: string;
}

export interface SubClaim {
  id: string;
  text: string;
  status: VerdictType;
  relation: EvidenceRelation;
  directness: Directness;
  evidence_quality: string;
}

export interface VerificationResponse {
  claim_id: string;
  original_claim: string;
  normalized_query: string;
  claim_type: ClaimType;
  detected_language: string;
  verdict: VerdictType;
  risk_level: RiskLevel;
  evidence_support_score: number;
  score_interpretation: string;
  explanation: string;
  sub_claims: SubClaim[];
  evidence: EvidenceItem[];
  scoring_factors: ScoringFactor[];
  doctor_questions: DoctorQuestion[];
  safety_disclaimer: string;
}

export interface CountrySnapshot {
  country_code: string;
  country_name: string;
  latitude: number;
  longitude: number;
  misinformation_risk_index: number;
  trending_category: string;
  active_claims_count: number;
  sample_claims: { claim: string; verdict: string; risk: string }[];
}

export interface MILLesson {
  id: string;
  title: string;
  category: string;
  reading_time: string;
  summary: string;
  full_content: string[];
  key_takeaways: string[];
  quiz: {
    question: string;
    options: string[];
    correct_index: number;
    explanation: string;
  }[];
}
