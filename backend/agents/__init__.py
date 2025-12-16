"""
Agents package initialization
Contains all autonomous agents for the predictive maintenance system
"""

from .master_agent import MasterAgent
from .data_analysis_agent import DataAnalysisAgent
from .diagnosis_agent import DiagnosisAgent
from .customer_engagement_agent import CustomerEngagementAgent
from .scheduling_agent import SchedulingAgent
from .feedback_agent import FeedbackAgent
from .manufacturing_insights_agent import ManufacturingInsightsAgent

__all__ = [
    'MasterAgent',
    'DataAnalysisAgent',
    'DiagnosisAgent',
    'CustomerEngagementAgent',
    'SchedulingAgent',
    'FeedbackAgent',
    'ManufacturingInsightsAgent'
]
