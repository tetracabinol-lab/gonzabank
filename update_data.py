import json
import os

# Simplified update script for the Cyberpunk Pipeline
def update_metrics():
    data_path = "src/dashboard-data.json"
    
    # Example data modification
    new_data = {
      "kpis": [
        { "id": "revenue", "title": "NEON REVENUE", "value": "$1.72B", "change": "+42%", "color": "blue" },
        { "id": "leads", "title": "HYPER LEADS", "value": "15.2k", "change": "+12%", "color": "pink" },
        { "id": "conversion", "title": "CONVERSION CORE", "value": "96.5%", "change": "+2.3%", "color": "wine" },
        { "id": "deals", "title": "DESTROYED DEALS", "value": "1,248", "change": "+70", "color": "blue" }
      ],
      "highlights": [
        { "title": "B2AI PROTOCOL STABLE", "desc": "Bank-to-Bank autonomous negotiation reached 99.9% consistency." },
        { "title": "CLOSE WON EVENT", "desc": "Tier 1 Bank cluster integrated AI Chat Negotiation, closing $450M in 4.5 minutes." }
      ],
      "chartData": [
        { "name": "JAN", "pipeline": 420, "revenue": 180, "aiAdoption": 34 },
        { "name": "FEB", "pipeline": 680, "revenue": 240, "aiAdoption": 51 },
        { "name": "MAR", "pipeline": 920, "revenue": 310, "aiAdoption": 67 },
        { "name": "APR", "pipeline": 1150, "revenue": 420, "aiAdoption": 82 },
        { "name": "MAY", "pipeline": 1380, "revenue": 590, "aiAdoption": 91 },
        { "name": "JUN", "pipeline": 1720, "revenue": 730, "aiAdoption": 97 }
      ],
      "bankingNodes": [
        { "text": "1. AI KYC Chat", "color": "blue" },
        { "text": "2. Conversational Onboarding", "color": "pink" },
        { "text": "3. Real-time Credit Scoring", "color": "wine" },
        { "text": "4. Fraud Detection Chat", "color": "blue" },
        { "text": "5. Personalized Wealth Advice", "color": "pink" },
        { "text": "6. Regulatory Compliance Bot", "color": "wine" },
        { "text": "7. Instant Loan Approval", "color": "blue" }
      ],
      "negotiationSteps": [
        { "title": "1. Primary Paper Ingestion", "desc": "Automated OCR and parsing of initial LC/SBLC documents.", "time": "15 sec" },
        { "title": "2. AI Negotiation Engine", "desc": "B2AI Agent analyzes risks and proposes counters.", "time": "45 sec" },
        { "title": "3. Bank-to-Bank Live Chat", "desc": "Direct LLM-to-LLM or human-to-LLM negotiation.", "time": "2-4 min" },
        { "title": "4. Back-to-Back Issuance", "desc": "Target bank generates mirroring paper with automated hedging.", "time": "30 sec" },
        { "title": "5. Digital Signature + Blockchain", "desc": "Legal execution and recording in blockchain ledger.", "time": "10 sec" }
      ],
      "negotiationPerformance": [
        { "name": "Traditional", "time": 48, "success": 62 },
        { "name": "AI Chat v4.0", "time": 0.15, "success": 99 }
      ],
      "closeWonNodes": [
        { "text": "1. Agreement Signed (AI Chat Confirmed)", "color": "blue" },
        { "text": "2. Transactional Data Sync B2B / B2AI", "color": "pink" },
        { "text": "3. Smart Contract Trigger", "color": "wine" },
        { "text": "4. Payment Instant Blockchain Verified", "color": "blue" },
        { "text": "5. CLOSE WON Deal Archived + Rewards", "color": "pink" }
      ],
      "initialDeals": [
        { "id": 1, "title": "Back-to-Back LC $450K", "type": "B2B", "value": 450000 },
        { "id": 2, "title": "Cross-Border Payment $120K", "type": "B2AI", "value": 120000 },
        { "id": 3, "title": "Trade Finance SBLC $890K", "type": "B2B", "value": 890000 },
        { "id": 4, "title": "AI Credit Line $2.1M", "type": "B2AI", "value": 2100000 },
        { "id": 5, "title": "Corporate Treasury Swap $670K", "type": "B2B", "value": 670000 }
      ]
    }

    if os.path.exists(data_path):
        with open(data_path, 'w', encoding='utf-8') as f:
            json.dump(new_data, f, indent=2)
        print("✅ Data updated successfully via Python!")
    else:
        print("❌ Error: dashboard-data.json not found in src/")

if __name__ == "__main__":
    update_metrics()
