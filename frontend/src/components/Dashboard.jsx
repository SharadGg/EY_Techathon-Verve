import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  Car, 
  Bell, 
  Calendar, 
  TrendingUp, 
  Wrench, 
  CheckCircle, 
  Zap,
  Package,
  Clock,
  Settings
} from 'lucide-react';

const Dashboard = () => {
  // State Management
  const [vehicleHealth, setVehicleHealth] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [agentLogs, setAgentLogs] = useState([]);
  const [selectedTab, setSelectedTab] = useState('dashboard');

  // API Base URL (change if needed)
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  // Fetch vehicle data on component mount
  useEffect(() => {
    fetchVehicleData();
  }, []);

  // Fetch Vehicle Health and Predictions
  const fetchVehicleData = async () => {
    try {
      setLoading(true);
      setError(null);
      const vehicleId = 'VEH-2024-001';
      
      const healthRes = await fetch(`${API_BASE_URL}/api/vehicle/${vehicleId}/health`);
      const predRes = await fetch(`${API_BASE_URL}/api/vehicle/${vehicleId}/predictions`);
      
      if (!healthRes.ok || !predRes.ok) {
        throw new Error('Failed to fetch data from backend. Make sure backend is running on port 8000.');
      }
      
      const healthData = await healthRes.json();
      const predData = await predRes.json();
      
      setVehicleHealth(healthData);
      setPredictions(predData.predictions || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  // Run Agent Simulation (Live Demo Feature)
  const runAgentSimulation = async () => {
    setSimulationRunning(true);
    setAgentLogs([]);

    const logs = [
      { 
        time: '0s', 
        agent: 'Master Agent', 
        action: '🚀 Initiated predictive analysis workflow', 
        status: 'active' 
      },
      { 
        time: '1s', 
        agent: 'Data Analysis Agent', 
        action: '📊 Collecting telematics data from vehicle sensors...', 
        status: 'active' 
      },
      { 
        time: '2s', 
        agent: 'Data Analysis Agent', 
        action: '⚠️ Anomaly detected: Engine vibration pattern abnormal (0.45 Hz)', 
        status: 'warning' 
      },
      { 
        time: '3s', 
        agent: 'Diagnosis Agent', 
        action: '🔍 Analyzing failure modes with ML models (XGBoost, Random Forest)...', 
        status: 'active' 
      },
      { 
        time: '4s', 
        agent: 'Diagnosis Agent', 
        action: '⚠️ Prediction: Engine mount failure in 15-20 days (85% confidence)', 
        status: 'warning' 
      },
      { 
        time: '5s', 
        agent: 'Customer Engagement Agent', 
        action: '📱 Sending proactive notification via SMS, Email, and App Push', 
        status: 'active' 
      },
      { 
        time: '6s', 
        agent: 'Customer Engagement Agent', 
        action: '✅ Customer notified successfully - Message delivered', 
        status: 'success' 
      },
      { 
        time: '7s', 
        agent: 'Scheduling Agent', 
        action: '📅 Finding optimal service slot based on bay capacity...', 
        status: 'active' 
      },
      { 
        time: '8s', 
        agent: 'Scheduling Agent', 
        action: '✅ Service appointment booked: Dec 15, 2025 at 10:00 AM', 
        status: 'success' 
      },
      { 
        time: '9s', 
        agent: 'Scheduling Agent', 
        action: '📦 Ordering spare parts: Engine Mount Kit (Estimated delivery: Dec 14)', 
        status: 'active' 
      },
      { 
        time: '10s', 
        agent: 'Manufacturing Insights Agent', 
        action: '🏭 Logging failure pattern for production quality team', 
        status: 'active' 
      },
      { 
        time: '11s', 
        agent: 'Feedback Agent', 
        action: '🔄 Model updated with new data point for continuous learning', 
        status: 'active' 
      },
      { 
        time: '12s', 
        agent: 'Master Agent', 
        action: '✅ Workflow completed successfully - All actions executed autonomously', 
        status: 'success' 
      }
    ];

    // Simulate agent execution with delays
    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAgentLogs(prev => [...prev, logs[i]]);
      
      if (i === logs.length - 1) {
        setSimulationRunning(false);
        // Refresh predictions after simulation
        fetchVehicleData();
      }
    }
  };

  // Book Service Appointment
  const handleBookService = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/schedule`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vehicle_id: 'VEH-2024-001',
          preferred_date: new Date().toISOString()
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to book service');
      }
      
      const data = await response.json();
      alert(`✅ Service Scheduled!\n\nDate: ${data.appointment_time}\nLocation: ${data.service_center}\nEstimated Duration: ${data.estimated_duration}\n\nYou will receive a confirmation via SMS and Email.`);
    } catch (error) {
      console.error('Error booking service:', error);
      alert('❌ Failed to book service. Please try again.');
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-4"></div>
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
        <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-8 max-w-2xl">
          <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white text-center mb-4">Connection Error</h2>
          <p className="text-slate-300 text-center mb-6">{error}</p>
          <div className="text-left text-sm text-slate-400 bg-slate-900/50 p-4 rounded mb-6">
            <p className="font-bold mb-2">Troubleshooting Steps:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Make sure backend is running: <code className="text-blue-400">uvicorn main:app --reload</code></li>
              <li>Check backend is accessible at: <code className="text-blue-400">http://localhost:8000</code></li>
              <li>Verify CORS settings in backend allow requests from port 3000</li>
              <li>Check for any firewall blocking ports 8000 or 3000</li>
            </ol>
          </div>
          <button 
            onClick={fetchVehicleData}
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Agentic AI Vehicle Maintenance System
          </h1>
          <p className="text-slate-300 text-lg">EY Techathon 6.0 - Autonomous Predictive Maintenance Dashboard</p>
          <p className="text-slate-400 text-sm mt-2">Powered by Master Agent + 6 Specialized Worker Agents</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 backdrop-blur p-6 rounded-xl border border-blue-500/30 transform transition-all hover:scale-105 hover:shadow-2xl">
            <Car className="w-10 h-10 mb-3 text-blue-400" />
            <p className="text-sm text-slate-400 mb-1">Vehicle ID</p>
            <p className="text-lg font-bold">{vehicleHealth?.vehicle_id}</p>
            <p className="text-xs text-slate-400 mt-1">{vehicleHealth?.model}</p>
          </div>

          <div className="bg-gradient-to-br from-green-900/40 to-green-800/40 backdrop-blur p-6 rounded-xl border border-green-500/30 transform transition-all hover:scale-105 hover:shadow-2xl">
            <Activity className="w-10 h-10 mb-3 text-green-400" />
            <p className="text-sm text-slate-400 mb-1">Health Score</p>
            <p className="text-4xl font-bold text-green-400">{vehicleHealth?.health_score}%</p>
            <p className="text-xs text-green-300 mt-1">Excellent Condition</p>
          </div>

          <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 backdrop-blur p-6 rounded-xl border border-purple-500/30 transform transition-all hover:scale-105 hover:shadow-2xl">
            <TrendingUp className="w-10 h-10 mb-3 text-purple-400" />
            <p className="text-sm text-slate-400 mb-1">Total Mileage</p>
            <p className="text-2xl font-bold">{vehicleHealth?.mileage?.toLocaleString()} km</p>
            <p className="text-xs text-slate-400 mt-1">Well Maintained</p>
          </div>

          <div className="bg-gradient-to-br from-orange-900/40 to-orange-800/40 backdrop-blur p-6 rounded-xl border border-orange-500/30 transform transition-all hover:scale-105 hover:shadow-2xl">
            <Bell className="w-10 h-10 mb-3 text-orange-400" />
            <p className="text-sm text-slate-400 mb-1">Active Alerts</p>
            <p className="text-4xl font-bold text-orange-400">{predictions.length}</p>
            <p className="text-xs text-orange-300 mt-1">Requires Attention</p>
          </div>
        </div>

        {/* Agent Simulation Button */}
        <div className="mb-8 text-center">
          <button
            onClick={runAgentSimulation}
            disabled={simulationRunning}
            className={`px-10 py-5 rounded-xl font-bold text-xl transition-all transform ${
              simulationRunning
                ? 'bg-slate-600 cursor-not-allowed scale-95'
                : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-2xl hover:scale-105 hover:shadow-blue-500/50'
            }`}
          >
            {simulationRunning ? (
              <span className="flex items-center gap-3">
                <Zap className="w-6 h-6 animate-pulse" />
                Running Agentic AI Simulation...
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              </span>
            ) : (
              <span className="flex items-center gap-3">
                <Zap className="w-6 h-6" />
                🚀 Run Agentic AI Simulation (Live Demo)
              </span>
            )}
          </button>
          <p className="text-slate-400 text-sm mt-3">
            Click to see all 6 autonomous agents working together in real-time
          </p>
        </div>

        {/* Agent Activity Logs */}
        {agentLogs.length > 0 && (
          <div className="mb-8 bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Zap className="w-7 h-7 text-yellow-400 animate-pulse" />
              Live Agent Activity Log
              <span className="ml-auto text-sm text-slate-400">Real-Time Monitoring</span>
            </h2>
            <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800">
              {agentLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg flex items-start gap-4 animate-fadeIn transition-all ${
                    log.status === 'success'
                      ? 'bg-green-900/30 border-l-4 border-green-500'
                      : log.status === 'warning'
                      ? 'bg-orange-900/30 border-l-4 border-orange-500'
                      : 'bg-blue-900/30 border-l-4 border-blue-500'
                  }`}
                >
                  <span className="text-xs text-slate-400 font-mono min-w-[40px] bg-slate-900/50 px-2 py-1 rounded">
                    {log.time}
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-blue-300 mb-1">{log.agent}</p>
                    <p className="text-sm text-slate-200">{log.action}</p>
                  </div>
                  {log.status === 'success' && <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 animate-bounce" />}
                  {log.status === 'warning' && <AlertTriangle className="w-6 h-6 text-orange-400 flex-shrink-0" />}
                  {log.status === 'active' && <Activity className="w-6 h-6 text-blue-400 animate-pulse flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column - Predictive Alerts */}
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 shadow-xl">
            <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
              <AlertTriangle className="w-7 h-7 text-orange-400" />
              AI-Predicted Failure Alerts
            </h2>
            <div className="space-y-4">
              {predictions.length > 0 ? (
                predictions.map(pred => (
                  <div
                    key={pred.id}
                    className={`p-5 rounded-xl border-2 transform transition-all hover:scale-102 hover:shadow-xl ${
                      pred.severity === 'high'
                        ? 'bg-red-900/30 border-red-500/50 hover:border-red-400'
                        : pred.severity === 'medium'
                        ? 'bg-yellow-900/30 border-yellow-500/50 hover:border-yellow-400'
                        : 'bg-blue-900/30 border-blue-500/50 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{pred.component}</h3>
                        <p className="text-xs text-slate-400 italic">{pred.failure_mode}</p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                        pred.severity === 'high' ? 'bg-red-600 animate-pulse' :
                        pred.severity === 'medium' ? 'bg-yellow-600' : 'bg-blue-600'
                      }`}>
                        {pred.severity}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                        <p className="text-xs text-slate-400 mb-1">Failure Probability</p>
                        <p className="text-3xl font-bold text-orange-400">{pred.probability}%</p>
                        <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                          <div 
                            className="bg-orange-500 h-2 rounded-full transition-all" 
                            style={{width: `${pred.probability}%`}}
                          ></div>
                        </div>
                      </div>
                      <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                        <p className="text-xs text-slate-400 mb-1">Time to Failure</p>
                        <p className="text-3xl font-bold text-red-400">{pred.days_to_failure}</p>
                        <p className="text-xs text-slate-400 mt-1">days remaining</p>
                      </div>
                    </div>

                    <div className="bg-slate-900/70 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                      <p className="text-xs text-slate-400 mb-2 font-semibold">💡 Recommended Action:</p>
                      <p className="text-sm text-slate-200">{pred.recommended_action}</p>
                    </div>

                    <button
                      onClick={handleBookService}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 py-3 rounded-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Calendar className="w-5 h-5" />
                      Book Service Appointment Now
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-green-900/20 rounded-xl border border-green-500/30">
                  <CheckCircle className="w-20 h-20 mx-auto mb-4 text-green-400" />
                  <p className="text-xl font-bold text-green-400 mb-2">All Systems Healthy!</p>
                  <p className="text-slate-400">No critical alerts detected. Vehicle is in excellent condition.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Vehicle & System Info */}
          <div className="space-y-6">
            {/* Vehicle Owner Details */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 shadow-xl">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <Car className="w-6 h-6 text-blue-400" />
                Vehicle Information
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                  <span className="text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    Owner
                  </span>
                  <span className="font-semibold text-lg">{vehicleHealth?.owner}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                  <span className="text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    Model
                  </span>
                  <span className="font-semibold text-lg">{vehicleHealth?.model}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                  <span className="text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Status
                  </span>
                  <span className="px-4 py-1 bg-green-600 rounded-full text-sm font-bold uppercase">
                    {vehicleHealth?.status}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Last Service
                  </span>
                  <span className="font-semibold">{vehicleHealth?.last_service}</span>
                </div>
              </div>
            </div>

            {/* System Performance Metrics */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 shadow-xl">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-400" />
                System Performance Metrics
              </h2>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400 font-medium">ML Prediction Accuracy</span>
                    <span className="text-sm font-bold text-green-400">85%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full animate-pulse" style={{width: '85%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400 font-medium">Downtime Reduction</span>
                    <span className="text-sm font-bold text-blue-400">30%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full" style={{width: '30%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400 font-medium">Customer Satisfaction ↑</span>
                    <span className="text-sm font-bold text-purple-400">+25%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400 font-medium">Service Efficiency ↑</span>
                    <span className="text-sm font-bold text-orange-400">+20%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full" style={{width: '70%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 shadow-xl">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <Settings className="w-6 h-6 text-cyan-400" />
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-3 group">
                  <Wrench className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  View Complete Service History
                </button>
                <button className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-3 group">
                  <Activity className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Real-Time Diagnostics Report
                </button>
                <button className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-3 group">
                  <Package className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Order Spare Parts
                </button>
                <button className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-3 group">
                  <Bell className="w-5 h-5 group-hover:ring-2 transition-all" />
                  Notification Preferences
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <div className="bg-slate-800/30 backdrop-blur rounded-xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">
              Powered by <span className="text-blue-400 font-bold">Agentic AI</span> | 
              <span className="text-cyan-400 font-bold"> EY Techathon 6.0</span> | 
              <span className="text-purple-400 font-bold"> Team Verve</span>
            </p>
            <p className="text-slate-500 text-xs">
              Transforming automotive service from reactive to predictive through autonomous AI orchestration
            </p>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 8px;
        }
        .scrollbar-thumb-slate-700::-webkit-scrollbar-thumb {
          background-color: #334155;
          border-radius: 4px;
        }
        .scrollbar-track-slate-800::-webkit-scrollbar-track {
          background-color: #1e293b;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
