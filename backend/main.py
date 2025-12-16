from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import asyncio
from datetime import datetime, timedelta

# Import agents
from agents.master_agent import MasterAgent

app = FastAPI(
    title="Agentic AI Vehicle Maintenance API",
    description="Predictive maintenance system with autonomous agents",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Master Agent
master_agent = MasterAgent()

# Pydantic Models
class VehicleData(BaseModel):
    vehicle_id: str
    telemetry: Dict

class ServiceSchedule(BaseModel):
    vehicle_id: str
    preferred_date: Optional[str] = None

# Mock Database (Replace with PostgreSQL in production)
MOCK_VEHICLES = {
    "VEH-2024-001": {
        "vehicle_id": "VEH-2024-001",
        "model": "Maruti Suzuki Swift",
        "manufacture_year": 2022,
        "owner": "Sharad Gupta",
        "health_score": 85,
        "mileage": 45230,
        "status": "active",
        "last_service": "2025-09-15"
    }
}

# Root Endpoint
@app.get("/")
async def root():
    return {
        "message": "Agentic AI Vehicle Maintenance API",
        "status": "running",
        "version": "1.0.0",
        "endpoints": {
            "health": "/api/vehicle/{vehicle_id}/health",
            "predictions": "/api/vehicle/{vehicle_id}/predictions",
            "analyze": "/api/analyze",
            "schedule": "/api/schedule"
        }
    }

# Health Check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# Analyze Vehicle
@app.post("/api/analyze")
async def analyze_vehicle(data: VehicleData):
    """
    Main endpoint for vehicle analysis
    Triggers Master Agent orchestration
    """
    try:
        result = await master_agent.orchestrate_workflow(data.vehicle_id)
        return {
            "status": "success",
            "data": result,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Get Vehicle Health
@app.get("/api/vehicle/{vehicle_id}/health")
async def get_vehicle_health(vehicle_id: str):
    """
    Get current vehicle health status
    """
    if vehicle_id not in MOCK_VEHICLES:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    vehicle = MOCK_VEHICLES[vehicle_id]
    
    return {
        "vehicle_id": vehicle["vehicle_id"],
        "model": vehicle["model"],
        "health_score": vehicle["health_score"],
        "mileage": vehicle["mileage"],
        "status": vehicle["status"],
        "last_service": vehicle["last_service"],
        "owner": vehicle["owner"]
    }

# Get Predictions
@app.get("/api/vehicle/{vehicle_id}/predictions")
async def get_predictions(vehicle_id: str):
    """
    Get failure predictions for a vehicle
    """
    if vehicle_id not in MOCK_VEHICLES:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    # Simulate predictions
    predictions = [
        {
            "id": 1,
            "component": "Engine Mount",
            "failure_mode": "Vibration-induced degradation",
            "probability": 85,
            "days_to_failure": 18,
            "severity": "high",
            "recommended_action": "Schedule service within 15 days"
        },
        {
            "id": 2,
            "component": "Brake Pads (Front)",
            "failure_mode": "Wear and tear",
            "probability": 72,
            "days_to_failure": 45,
            "severity": "medium",
            "recommended_action": "Monitor and schedule in 30 days"
        },
        {
            "id": 3,
            "component": "Air Filter",
            "failure_mode": "Dust accumulation",
            "probability": 68,
            "days_to_failure": 30,
            "severity": "low",
            "recommended_action": "Replace during next service"
        }
    ]
    
    return {"predictions": predictions}

# Schedule Service
@app.post("/api/schedule")
async def schedule_service(data: ServiceSchedule):
    """
    Schedule a service appointment
    """
    if data.vehicle_id not in MOCK_VEHICLES:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    # Generate appointment time
    if data.preferred_date:
        appointment_time = data.preferred_date
    else:
        # Schedule for 7 days from now
        appointment_time = (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d %H:%M:%S")
    
    return {
        "status": "scheduled",
        "vehicle_id": data.vehicle_id,
        "appointment_time": appointment_time,
        "service_center": "Maruti Service Center - Sector 18, Noida",
        "estimated_duration": "2-3 hours",
        "parts_ordered": ["Engine Mount Kit", "Oil Filter"],
        "message": "Service appointment confirmed. You will receive SMS/Email confirmation."
    }

# Get Manufacturing Insights
@app.get("/api/manufacturing/insights")
async def get_manufacturing_insights():
    """
    Get aggregated failure patterns for manufacturing team
    """
    insights = {
        "total_vehicles_analyzed": 15430,
        "common_failures": [
            {
                "component": "Engine Mount",
                "frequency": 234,
                "affected_models": ["Swift", "Baleno", "Dzire"],
                "recommendation": "Review mounting bracket design for 2022-2024 models"
            },
            {
                "component": "Brake Pad",
                "frequency": 189,
                "affected_models": ["Swift", "Wagon R"],
                "recommendation": "Consider upgrading brake pad material composition"
            }
        ],
        "quality_score": 87.5,
        "trend": "improving"
    }
    
    return insights

# Get All Vehicles
@app.get("/api/vehicles")
async def get_all_vehicles():
    """
    Get list of all vehicles
    """
    return {"vehicles": list(MOCK_VEHICLES.values())}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
