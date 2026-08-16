from enum import Enum
from typing import List, Optional
from pydantic import BaseModel, Field

class VerdictType(str, Enum):
    SUPPORTED = "SUPPORTED"
    MOSTLY_SUPPORTED = "MOSTLY_SUPPORTED"
    PARTIALLY_SUPPORTED = "PARTIALLY_SUPPORTED"
    INSUFFICIENT_EVIDENCE = "INSUFFICIENT_EVIDENCE"
    NOT_SUPPORTED = "NOT_SUPPORTED"
    CONTRADICTED = "CONTRADICTED"
    CONTEXT_REQUIRED = "CONTEXT_REQUIRED"

class RiskLevel(str, Enum):
    LOW = "LOW"
    MODERATE = "MODERATE"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"

class StanceType(str, Enum):
    SUPPORTS = "SUPPORTS"
    CONTRADICTS = "CONTRADICTS"
    NEUTRAL = "NEUTRAL"
    UNCERTAIN = "UNCERTAIN"

class EvidenceRelation(str, Enum):
    DIRECTLY_SUPPORTS = "DIRECTLY_SUPPORTS"
    DIRECTLY_CONTRADICTS = "DIRECTLY_CONTRADICTS"
    DOES_NOT_DIRECTLY_ADDRESS = "DOES_NOT_DIRECTLY_ADDRESS"
    INDIRECT_CONTEXTUAL = "INDIRECT_CONTEXTUAL"

class Directness(str, Enum):
    DIRECT = "DIRECT"
    INDIRECT = "INDIRECT"
    WEAKLY_RELATED = "WEAKLY_RELATED"
    NOT_RELEVANT = "NOT_RELEVANT"

class ClaimType(str, Enum):
    PREVENTION = "PREVENTION"
    TREATMENT = "TREATMENT"
    CURE = "CURE"
    DIAGNOSIS = "DIAGNOSIS"
    CAUSE = "CAUSE"
    RISK = "RISK"
    SAFETY = "SAFETY"
    SIDE_EFFECT = "SIDE_EFFECT"
    DOSAGE = "DOSAGE"
    REPLACEMENT_OF_TREATMENT = "REPLACEMENT_OF_TREATMENT"
    NUTRITION = "NUTRITION"
    GENERAL_WELLNESS = "GENERAL_WELLNESS"

class EvidenceType(str, Enum):
    SYSTEMATIC_REVIEW = "SYSTEMATIC_REVIEW"
    META_ANALYSIS = "META_ANALYSIS"
    CLINICAL_GUIDELINE = "CLINICAL_GUIDELINE"
    RANDOMIZED_CONTROLLED_TRIAL = "RANDOMIZED_CONTROLLED_TRIAL"
    CLINICAL_TRIAL = "CLINICAL_TRIAL"
    OBSERVATIONAL_STUDY = "OBSERVATIONAL_STUDY"
    CASE_REPORT = "CASE_REPORT"
    LABORATORY_STUDY = "LABORATORY_STUDY"
    ANIMAL_STUDY = "ANIMAL_STUDY"
    MECHANISTIC_STUDY = "MECHANISTIC_STUDY"
    EXPERT_OPINION = "EXPERT_OPINION"
    GENERAL_ARTICLE = "GENERAL_ARTICLE"

class SourceType(str, Enum):
    PUBMED = "PubMed Biomedical Literature"
    EUROPE_PMC = "Europe PMC REST API"
    WHO = "World Health Organization (WHO)"
    CDC = "Centers for Disease Control (CDC)"
    NIH = "National Institutes of Health (NIH)"
    NCI = "National Cancer Institute (NCI)"
    ICMR = "Indian Council of Medical Research (ICMR)"
    MOHFW = "Ministry of Health & Family Welfare (MoHFW)"
    FDA = "US Food & Drug Administration (FDA)"

class EvidenceItem(BaseModel):
    id: str
    title: str
    authors: Optional[str] = "Medical Consensus Panel"
    journal_or_publisher: str
    publication_year: int
    url: str
    doi_or_pmid: Optional[str] = None
    abstract_snippet: str
    source_type: SourceType
    stance: StanceType = StanceType.NEUTRAL
    relation: EvidenceRelation = EvidenceRelation.DOES_NOT_DIRECTLY_ADDRESS
    evidence_type: EvidenceType = EvidenceType.CLINICAL_TRIAL
    directness: Directness = Directness.INDIRECT
    source_authority_score: int = Field(default=90, ge=0, le=100)
    claim_relevance_score: int = Field(default=50, ge=0, le=100)
    credibility_grade: str = Field(default="A", description="A+, A, B, C grade")
    credibility_score: int = Field(default=90, ge=0, le=100)
    study_type: Optional[str] = "Clinical Research Study"

class ScoringFactor(BaseModel):
    factor_name: str
    impact: int = Field(description="Positive or negative score contribution")
    rationale: str

class DoctorQuestion(BaseModel):
    id: str
    category: str
    question: str
    clinical_context: str

class SubClaim(BaseModel):
    id: str
    text: str
    status: VerdictType
    relation: EvidenceRelation = EvidenceRelation.DOES_NOT_DIRECTLY_ADDRESS
    directness: Directness = Directness.INDIRECT
    evidence_quality: str = "Indirect / Topic Related"

class VerificationRequest(BaseModel):
    claim_text: str
    input_type: str = Field(default="text_claim")
    language: Optional[str] = "en"
    force_demo: Optional[bool] = False

class VerificationResponse(BaseModel):
    claim_id: str
    original_claim: str
    normalized_query: str
    claim_type: ClaimType = ClaimType.GENERAL_WELLNESS
    detected_language: str
    verdict: VerdictType
    risk_level: RiskLevel
    evidence_support_score: float = Field(ge=0.0, le=100.0)
    score_interpretation: str
    explanation: str
    sub_claims: List[SubClaim]
    evidence: List[EvidenceItem]
    scoring_factors: List[ScoringFactor]
    doctor_questions: List[DoctorQuestion]
    safety_disclaimer: str = (
        "HealRight provides evidence-based health information and does not diagnose conditions, "
        "prescribe treatment, or replace professional medical advice."
    )

class CountrySnapshot(BaseModel):
    country_code: str
    country_name: str
    latitude: float
    longitude: float
    misinformation_risk_index: int
    trending_category: str
    active_claims_count: int
    sample_claims: List[dict]
