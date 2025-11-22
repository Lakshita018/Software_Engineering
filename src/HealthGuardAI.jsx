import React, { useState } from 'react';
import { Upload, FileText, Activity, Users, MessageCircle, AlertCircle, CheckCircle, TrendingUp, User, LogOut, Home, BarChart3, UserPlus, Menu, X } from 'lucide-react';

const HealthGuardAI = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [userRole, setUserRole] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [familyMembers, setFamilyMembers] = useState([
    { id: 1, name: 'John Doe', relation: 'Self', lastReport: '2024-11-15', status: 'normal' },
    { id: 2, name: 'Jane Doe', relation: 'Spouse', lastReport: '2024-11-10', status: 'attention' },
  ]);

  // Mock analysis data
  const mockAnalysisData = {
    parameters: [
      { name: 'Hemoglobin', value: 12.5, unit: 'g/dL', range: '13.5-17.5', status: 'low', severity: 'slight' },
      { name: 'WBC Count', value: 7500, unit: 'cells/μL', range: '4000-11000', status: 'normal', severity: 'none' },
      { name: 'Blood Glucose', value: 145, unit: 'mg/dL', range: '70-100', status: 'high', severity: 'moderate' },
      { name: 'Cholesterol', value: 220, unit: 'mg/dL', range: '<200', status: 'high', severity: 'slight' },
      { name: 'Blood Pressure', value: '140/90', unit: 'mmHg', range: '<120/80', status: 'high', severity: 'moderate' },
    ],
    specialist: 'Endocrinologist',
    lifestyle: {
      diet: ['Reduce sugar intake', 'Increase leafy green vegetables', 'Add iron-rich foods'],
      exercise: ['30 minutes walking daily', 'Yoga or light aerobics', 'Avoid strenuous activities']
    }
  };

  const handleLogin = (role) => {
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      setAnalyzing(true);
      
      // Simulate analysis
      setTimeout(() => {
        setAnalyzing(false);
        setReportData(mockAnalysisData);
        setCurrentPage('results');
      }, 3000);
    }
  };

  const handleChatSubmit = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, 
        { type: 'user', text: chatInput },
        { type: 'bot', text: 'I understand your concern about ' + chatInput + '. Based on your report, I recommend consulting with your healthcare provider for personalized advice.' }
      ]);
      setChatInput('');
    }
  };

  const Sidebar = () => (
    <div className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Activity className="w-8 h-8" />
            <span className="text-xl font-bold">HealthGuard AI</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="space-y-2">
          <button onClick={() => setCurrentPage('dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${currentPage === 'dashboard' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'}`}>
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button onClick={() => setCurrentPage('upload')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${currentPage === 'upload' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'}`}>
            <Upload className="w-5 h-5" />
            <span>Upload Report</span>
          </button>
          <button onClick={() => setCurrentPage('results')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${currentPage === 'results' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'}`}>
            <BarChart3 className="w-5 h-5" />
            <span>Analysis</span>
          </button>
          {userRole === 'family' && (
            <button onClick={() => setCurrentPage('family')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${currentPage === 'family' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'}`}>
              <Users className="w-5 h-5" />
              <span>Family Dashboard</span>
            </button>
          )}
          <button onClick={() => setCurrentPage('chat')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${currentPage === 'chat' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'}`}>
            <MessageCircle className="w-5 h-5" />
            <span>AI Assistant</span>
          </button>
        </nav>
      </div>
      
      <div className="absolute bottom-0 w-full p-6">
        <button onClick={() => setCurrentPage('login')} className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Activity className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">HealthGuard AI</h1>
          <p className="text-gray-600">Your Intelligent Healthcare Assistant</p>
        </div>
        
        <div className="space-y-4">
          <button onClick={() => handleLogin('standard')} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
            Login as Standard User
          </button>
          <button onClick={() => handleLogin('family')} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
            Login as Family Admin
          </button>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Don't have an account? <span className="text-blue-600 cursor-pointer hover:underline">Sign Up</span></p>
        </div>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-600">Here's your health overview</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <FileText className="w-8 h-8 mb-2" />
          <p className="text-sm opacity-90">Total Reports</p>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <CheckCircle className="w-8 h-8 mb-2" />
          <p className="text-sm opacity-90">Normal Results</p>
          <p className="text-3xl font-bold">8</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
          <AlertCircle className="w-8 h-8 mb-2" />
          <p className="text-sm opacity-90">Needs Attention</p>
          <p className="text-3xl font-bold">4</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <TrendingUp className="w-8 h-8 mb-2" />
          <p className="text-sm opacity-90">Health Score</p>
          <p className="text-3xl font-bold">78%</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Reports</h2>
        <div className="space-y-3">
          {['Blood Test - Nov 15, 2024', 'X-Ray Report - Nov 10, 2024', 'Lipid Profile - Nov 5, 2024'].map((report, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-800">{report}</span>
              </div>
              <span className="text-sm text-gray-500">View</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const UploadPage = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Upload Medical Report</h1>
        <p className="text-gray-600">Upload your report in PDF, JPG, or PNG format</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="border-4 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 transition">
          <input type="file" id="fileUpload" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileUpload} className="hidden" />
          <label htmlFor="fileUpload" className="cursor-pointer">
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-700 mb-2">Click to upload or drag and drop</p>
            <p className="text-sm text-gray-500">PDF, JPG, PNG (Max 10MB)</p>
          </label>
        </div>
        
        {analyzing && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="font-semibold text-blue-800">Analyzing your report...</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Extracting data and performing AI analysis</p>
          </div>
        )}
      </div>
      
      <div className="mt-8 bg-blue-50 rounded-xl p-6">
        <h3 className="font-bold text-gray-800 mb-3">Tips for best results:</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <span>Ensure the report is clear and legible</span>
          </li>
          <li className="flex items-start space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <span>Avoid blurry or low-quality scans</span>
          </li>
          <li className="flex items-start space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <span>Upload the complete report for accurate analysis</span>
          </li>
        </ul>
      </div>
    </div>
  );

  const ResultsPage = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Analysis Results</h1>
        <p className="text-gray-600">Detailed breakdown of your health parameters</p>
      </div>
      
      {reportData && (
        <>
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Health Parameters</h2>
            <div className="space-y-3">
              {reportData.parameters.map((param, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-800">{param.name}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      param.status === 'normal' ? 'bg-green-100 text-green-800' :
                      param.severity === 'slight' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {param.status === 'normal' ? 'Normal' : param.status === 'low' ? 'Low' : 'High'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Value: <span className="font-semibold text-gray-800">{param.value} {param.unit}</span></span>
                    <span>Normal Range: {param.range}</span>
                  </div>
                  {param.status !== 'normal' && (
                    <div className="mt-2 text-sm">
                      <span className={`font-semibold ${
                        param.severity === 'slight' ? 'text-yellow-700' : 'text-red-700'
                      }`}>
                        Severity: {param.severity.charAt(0).toUpperCase() + param.severity.slice(1)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recommended Specialist</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <User className="w-12 h-12 text-blue-600 mb-2" />
                <p className="text-2xl font-bold text-blue-900">{reportData.specialist}</p>
                <p className="text-sm text-gray-600 mt-2">Based on your report analysis, we recommend consulting this specialist</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Lifestyle Guidance</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Diet Recommendations:</h3>
                  <ul className="space-y-1">
                    {reportData.lifestyle.diet.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Exercise Suggestions:</h3>
                  <ul className="space-y-1">
                    {reportData.lifestyle.exercise.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-yellow-900 mb-1">Important Disclaimer</p>
                <p className="text-sm text-yellow-800">This analysis is for informational purposes only and does not constitute medical advice. Please consult with a healthcare professional for proper diagnosis and treatment.</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const FamilyDashboard = () => (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Family Dashboard</h1>
          <p className="text-gray-600">Monitor your family's health in one place</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <UserPlus className="w-5 h-5" />
          <span>Invite Member</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {familyMembers.map(member => (
          <div key={member.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.relation}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                member.status === 'normal' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {member.status === 'normal' ? 'Healthy' : 'Attention'}
              </span>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-600">Last Report: {member.lastReport}</p>
              <button className="mt-3 w-full bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition font-semibold">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ChatPage = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">AI Health Assistant</h1>
        <p className="text-gray-600">Ask me anything about your health reports</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg h-[600px] flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="bg-blue-50 rounded-lg p-3 max-w-md">
              <p className="text-gray-800">Hello! I'm your AI health assistant. How can I help you understand your medical reports today?</p>
            </div>
          </div>
          
          {chatMessages.map((msg, i) => (
            <div key={i} className={`flex items-start space-x-3 ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.type === 'user' ? 'bg-gray-300' : 'bg-blue-600'
              }`}>
                {msg.type === 'user' ? <User className="w-5 h-5 text-gray-700" /> : <MessageCircle className="w-5 h-5 text-white" />}
              </div>
              <div className={`rounded-lg p-3 max-w-md ${
                msg.type === 'user' ? 'bg-gray-100' : 'bg-blue-50'
              }`}>
                <p className="text-gray-800">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
              placeholder="Type your question here..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handleChatSubmit} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (currentPage === 'login') {
    return <LoginPage />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto">
        <div className="lg:hidden bg-white shadow-md p-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center space-x-2">
            <Activity className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-gray-800">HealthGuard AI</span>
          </div>
          <div className="w-6" />
        </div>
        
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'upload' && <UploadPage />}
        {currentPage === 'results' && <ResultsPage />}
        {currentPage === 'family' && <FamilyDashboard />}
        {currentPage === 'chat' && <ChatPage />}
      </div>
      
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" />
      )}
    </div>
  );
};

export default HealthGuardAI;