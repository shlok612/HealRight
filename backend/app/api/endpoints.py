from fastapi import APIRouter, UploadFile, File, Form, Query, HTTPException
from typing import List, Optional
from app.models.schemas import (
    VerificationRequest, VerificationResponse, EvidenceItem, CountrySnapshot
)
from app.services.verdict_engine import VerdictEngineService
from app.services.pubmed_service import BiomedicalRetrieverService
from app.services.ocr_service import OCRService
from app.services.country_map_service import CountryMapService

router = APIRouter()

@router.post("/verify", response_model=VerificationResponse)
async def verify_claim(req: VerificationRequest):
    """
    Main Evidence-First Health Misinformation Verification Endpoint.
    Searches PubMed & Europe PMC live APIs, evaluates evidence quality, and executes deterministic scoring.
    """
    live_evidence: List[EvidenceItem] = []
    if not req.force_demo and len(req.claim_text.strip()) > 5:
        # Fetch live biomedical literature asynchronously
        pm_items = await BiomedicalRetrieverService.search_pubmed(req.claim_text, max_results=3)
        epmc_items = await BiomedicalRetrieverService.search_europe_pmc(req.claim_text, max_results=2)
        live_evidence = pm_items + epmc_items

    return VerdictEngineService.verify(req, live_evidence=live_evidence)

@router.post("/ocr")
async def extract_ocr_text(file: UploadFile = File(...)):
    """
    Extract text from uploaded screenshot or image file (PNG, JPG, WEBP).
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded must be an image (PNG, JPG, WEBP)")
    
    contents = await file.read()
    extracted_text = OCRService.extract_text_from_bytes(contents)
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "extracted_text": extracted_text
    }

@router.get("/map-data", response_model=List[CountrySnapshot])
async def get_map_snapshots():
    """
    Returns global country-level misinformation activity map dataset.
    """
    return CountryMapService.get_all_snapshots()

@router.get("/health")
async def health_check():
    return {
        "status": "online",
        "service": "HealRight Health Verification API",
        "version": "1.0.0",
        "authority_sources": ["WHO", "CDC", "NIH", "NHS", "FDA", "ICMR", "PubMed", "Europe PMC"]
    }
