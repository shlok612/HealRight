from typing import List
from app.models.schemas import CountrySnapshot

COUNTRY_SNAPSHOTS: List[CountrySnapshot] = [
    CountrySnapshot(
        country_code="IND",
        country_name="India",
        latitude=20.5937,
        longitude=78.9629,
        misinformation_risk_index=78,
        trending_category="Infectious Diseases & Herbal Remedies",
        active_claims_count=1420,
        sample_claims=[
            {"claim": "Drinking warm salt water on an empty stomach reverses severe hypertension", "verdict": "CONTRADICTED", "risk": "CRITICAL"},
            {"claim": "Turmeric curcumin extract has anti-inflammatory properties shown in clinical studies", "verdict": "SUPPORTED", "risk": "LOW"},
            {"claim": "Garlic and lemon juice cure COVID-19", "verdict": "CONTRADICTED", "risk": "HIGH"}
        ]
    ),
    CountrySnapshot(
        country_code="USA",
        country_name="United States",
        latitude=37.0902,
        longitude=-95.7129,
        misinformation_risk_index=65,
        trending_category="Vaccine Genomics & Wellness Supplements",
        active_claims_count=1890,
        sample_claims=[
            {"claim": "mRNA vaccines modify human nuclear DNA permanently", "verdict": "CONTRADICTED", "risk": "CRITICAL"},
            {"claim": "High dose Vitamin C prevents all seasonal flu", "verdict": "PARTIALLY_SUPPORTED", "risk": "LOW"}
        ]
    ),
    CountrySnapshot(
        country_code="GBR",
        country_name="United Kingdom",
        latitude=55.3781,
        longitude=-3.4360,
        misinformation_risk_index=42,
        trending_category="Oncology Diets & Alternative Therapies",
        active_claims_count=610,
        sample_claims=[
            {"claim": "Alkaline water starves cancer cells by increasing blood pH", "verdict": "CONTRADICTED", "risk": "HIGH"}
        ]
    ),
    CountrySnapshot(
        country_code="NGA",
        country_name="Nigeria",
        latitude=9.0820,
        longitude=8.6753,
        misinformation_risk_index=84,
        trending_category="Malaria Concoctions & Miracle Cures",
        active_claims_count=980,
        sample_claims=[
            {"claim": "Boiled neem leaf tea completely cures falciparum malaria without Artemisinin", "verdict": "CONTRADICTED", "risk": "CRITICAL"}
        ]
    ),
    CountrySnapshot(
        country_code="BRA",
        country_name="Brazil",
        latitude=-14.2350,
        longitude=-51.9253,
        misinformation_risk_index=71,
        trending_category="Tropical Parasites & Anti-viral Protocols",
        active_claims_count=1150,
        sample_claims=[
            {"claim": "Ivermectin prophylaxis grants 100% immunity to viral respiratory infection", "verdict": "NOT_SUPPORTED", "risk": "HIGH"}
        ]
    ),
    CountrySnapshot(
        country_code="JPN",
        country_name="Japan",
        latitude=36.2048,
        longitude=138.2529,
        misinformation_risk_index=31,
        trending_category="Longevity Diets & Hydrogen Water",
        active_claims_count=320,
        sample_claims=[
            {"claim": "Hydrogen enriched water reverses cellular aging", "verdict": "INSUFFICIENT_EVIDENCE", "risk": "LOW"}
        ]
    )
]

class CountryMapService:
    @classmethod
    def get_all_snapshots(cls) -> List[CountrySnapshot]:
        return COUNTRY_SNAPSHOTS
