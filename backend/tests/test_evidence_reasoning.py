import sys
import os
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app
from app.models.schemas import VerdictType, RiskLevel, ClaimType, EvidenceRelation, Directness
from app.services.verdict_engine import VerdictEngineService
from app.models.schemas import VerificationRequest

client = TestClient(app)

def test_regression_brown_sugar_diabetes():
    """
    Test 1: 'does eating brown sugar lower diabetes'
    Must NOT show DIRECTLY_SUPPORTS or green support badge.
    Expected: NOT_SUPPORTED or INSUFFICIENT_EVIDENCE, Risk: HIGH.
    """
    req = VerificationRequest(claim_text="does eating brown sugar lower diabetes", force_demo=True)
    res = VerdictEngineService.verify(req)
    
    assert res.verdict in [VerdictType.NOT_SUPPORTED, VerdictType.INSUFFICIENT_EVIDENCE]
    assert res.verdict != VerdictType.SUPPORTED
    assert res.risk_level in [RiskLevel.HIGH, RiskLevel.CRITICAL]
    assert res.evidence_support_score <= 20.0
    
    # Check that main claim relation is NOT DIRECTLY_SUPPORTS
    main_subclaim = [s for s in res.sub_claims if "lowers diabetes" in s.text.lower() or "eating brown sugar" in s.text.lower()][0]
    assert main_subclaim.relation != EvidenceRelation.DIRECTLY_SUPPORTS

def test_regression_turmeric_lung_cancer_cure():
    """
    Test 2: 'drinking turmeric milk cures lung cancer'
    Expected: NOT_SUPPORTED / INSUFFICIENT_EVIDENCE, Risk: CRITICAL.
    """
    req = VerificationRequest(claim_text="drinking turmeric milk cures lung cancer", force_demo=True)
    res = VerdictEngineService.verify(req)
    
    assert res.verdict in [VerdictType.NOT_SUPPORTED, VerdictType.INSUFFICIENT_EVIDENCE]
    assert res.risk_level == RiskLevel.CRITICAL
    assert res.evidence_support_score <= 15.0

def test_regression_antibiotics_viral_infections():
    """
    Test 3: 'antibiotics cure viral infections'
    Expected: CONTRADICTED.
    """
    req = VerificationRequest(claim_text="antibiotics cure viral infections", force_demo=True)
    res = VerdictEngineService.verify(req)
    
    assert res.verdict in [VerdictType.CONTRADICTED, VerdictType.NOT_SUPPORTED]
    assert res.evidence_support_score < 20.0

def test_regression_exercise_cardiovascular():
    """
    Test 4: 'exercise can help improve cardiovascular health'
    Expected: SUPPORTED.
    """
    req = VerificationRequest(claim_text="exercise can help improve cardiovascular health", force_demo=True)
    res = VerdictEngineService.verify(req)
    
    assert res.verdict in [VerdictType.SUPPORTED, VerdictType.MOSTLY_SUPPORTED]
    assert res.evidence_support_score > 80.0
    assert res.risk_level == RiskLevel.LOW

def test_regression_reduced_sugar_glucose():
    """
    Test 5: 'reducing added sugar can help manage blood glucose'
    Expected: SUPPORTED.
    """
    req = VerificationRequest(claim_text="reducing added sugar can help manage blood glucose", force_demo=True)
    res = VerdictEngineService.verify(req)
    
    assert res.verdict in [VerdictType.SUPPORTED, VerdictType.MOSTLY_SUPPORTED]
    assert res.evidence_support_score > 80.0
    assert res.risk_level == RiskLevel.LOW
    assert res.evidence[0].relation == EvidenceRelation.DIRECTLY_SUPPORTS
