import sys
import os
from fastapi.testclient import TestClient

# Ensure app package is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app
from app.models.schemas import VerdictType, RiskLevel
from app.services.verdict_engine import VerdictEngineService
from app.models.schemas import VerificationRequest

client = TestClient(app)

def test_health_check():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"
    assert "WHO" in data["authority_sources"]

def test_garlic_claim_verification():
    req = VerificationRequest(claim_text="Garlic and lemon juice cure COVID-19", force_demo=True)
    res = VerdictEngineService.verify(req)
    assert res.verdict == VerdictType.CONTRADICTED
    assert res.risk_level == RiskLevel.HIGH
    assert res.evidence_support_score < 25.0
    assert len(res.evidence) >= 2
    assert len(res.doctor_questions) >= 1

def test_mrna_vaccine_verification():
    req = VerificationRequest(claim_text="mRNA vaccines modify human DNA permanently", force_demo=True)
    res = VerdictEngineService.verify(req)
    assert res.verdict == VerdictType.CONTRADICTED
    assert res.risk_level == RiskLevel.CRITICAL
    assert len(res.scoring_factors) >= 2

def test_turmeric_curcumin_verification():
    req = VerificationRequest(claim_text="Turmeric curcumin extract has anti-inflammatory properties", force_demo=True)
    res = VerdictEngineService.verify(req)
    assert res.verdict == VerdictType.SUPPORTED
    assert res.risk_level == RiskLevel.LOW
    assert res.evidence_support_score > 75.0

def test_saltwater_hypertension_verification():
    req = VerificationRequest(claim_text="Drinking warm salt water on an empty stomach reverses severe hypertension", force_demo=True)
    res = VerdictEngineService.verify(req)
    assert res.verdict == VerdictType.CONTRADICTED
    assert res.risk_level == RiskLevel.CRITICAL

def test_api_verify_endpoint():
    payload = {
        "claim_text": "High dose Vitamin C prevents all seasonal flu",
        "input_type": "text_claim",
        "force_demo": True
    }
    response = client.post("/api/v1/verify", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["verdict"] == "PARTIALLY_SUPPORTED"
    assert "safety_disclaimer" in data

def test_map_data_endpoint():
    response = client.get("/api/v1/map-data")
    assert response.status_code == 200
    snapshots = response.json()
    assert len(snapshots) >= 4
    country_codes = [s["country_code"] for s in snapshots]
    assert "IND" in country_codes
    assert "USA" in country_codes
