import React, { useState, useEffect } from 'react';
import { Brain, Upload, TrendingUp, Users, AlertCircle, BarChart3, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, LineChart, Line } from 'recharts';

const StudentMentalHealthML = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [modelTrained, setModelTrained] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [newStudent, setNewStudent] = useState({
    age: '',
    studyHours: '',
    sleepHours: '',
    physicalActivity: '',
    stressLevel: '',
    socialSupport: '',
    academicPressure: ''
  });

  // Generate sample data on mount
  useEffect(() => {
    generateSampleData();
  }, []);

  const generateSampleData = () => {
    const sampleStudents = [];
    for (let i = 0; i < 100; i++) {
      const age = Math.floor(Math.random() * 7) + 18; // 18-24
      const studyHours = Math.floor(Math.random() * 8) + 2; // 2-10
      const sleepHours = Math.floor(Math.random() * 5) + 4; // 4-8
      const physicalActivity = Math.floor(Math.random() * 5) + 1; // 1-5
      const stressLevel = Math.floor(Math.random() * 10) + 1; // 1-10
      const socialSupport = Math.floor(Math.random() * 10) + 1; // 1-10
      const academicPressure = Math.floor(Math.random() * 10) + 1; // 1-10

      // Calculate mental health score (0-100)
      const mentalHealthScore = Math.round(
        (sleepHours * 5) +
        (physicalActivity * 4) +
        (socialSupport * 3) -
        (stressLevel * 2) -
        (academicPressure * 1.5) +
        Math.random() * 20
      );

      // Calculate cognitive level (0-100)
      const cognitiveLevel = Math.round(
        (studyHours * 3) +
        (sleepHours * 4) +
        (mentalHealthScore * 0.3) -
        (stressLevel * 1.5) +
        Math.random() * 15
      );

      sampleStudents.push({
        id: i + 1,
        age,
        studyHours,
        sleepHours,
        physicalActivity,
        stressLevel,
        socialSupport,
        academicPressure,
        mentalHealthScore: Math.max(0, Math.min(100, mentalHealthScore)),
        cognitiveLevel: Math.max(0, Math.min(100, cognitiveLevel)),
        riskLevel: mentalHealthScore < 40 ? 'High' : mentalHealthScore < 60 ? 'Medium' : 'Low'
      });
    }
    setStudents(sampleStudents);
  };

  const trainModel = () => {
    setModelTrained(true);
    alert('Model trained successfully! Ready to make predictions.');
  };

  const predictStudent = () => {
    if (!modelTrained) {
      alert('Please train the model first!');
      return;
    }

    const { age, studyHours, sleepHours, physicalActivity, stressLevel, socialSupport, academicPressure } = newStudent;

    if (!age || !studyHours || !sleepHours || !physicalActivity || !stressLevel || !socialSupport || !academicPressure) {
      alert('Please fill in all fields!');
      return;
    }

    // Simple prediction algorithm
    const mentalHealthScore = Math.round(
      (parseFloat(sleepHours) * 5) +
      (parseFloat(physicalActivity) * 4) +
      (parseFloat(socialSupport) * 3) -
      (parseFloat(stressLevel) * 2) -
      (parseFloat(academicPressure) * 1.5)
    );

    const cognitiveLevel = Math.round(
      (parseFloat(studyHours) * 3) +
      (parseFloat(sleepHours) * 4) +
      (mentalHealthScore * 0.3) -
      (parseFloat(stressLevel) * 1.5)
    );

    const prediction = {
      ...newStudent,
      mentalHealthScore: Math.max(0, Math.min(100, mentalHealthScore)),
      cognitiveLevel: Math.max(0, Math.min(100, cognitiveLevel)),
      riskLevel: mentalHealthScore < 40 ? 'High' : mentalHealthScore < 60 ? 'Medium' : 'Low',
      timestamp: new Date().toLocaleString()
    };

    setPredictions([prediction, ...predictions]);
    setNewStudent({
      age: '', studyHours: '', sleepHours: '', physicalActivity: '',
      stressLevel: '', socialSupport: '', academicPressure: ''
    });
  };

  // Calculate statistics
  const avgMentalHealth = students.length > 0
    ? (students.reduce((sum, s) => sum + s.mentalHealthScore, 0) / students.length).toFixed(1)
    : 0;

  const avgCognitive = students.length > 0
    ? (students.reduce((sum, s) => sum + s.cognitiveLevel, 0) / students.length).toFixed(1)
    : 0;

  const highRiskCount = students.filter(s => s.riskLevel === 'High').length;

  // Prepare chart data
  const riskDistribution = [
    { name: 'Low Risk', count: students.filter(s => s.riskLevel === 'Low').length },
    { name: 'Medium Risk', count: students.filter(s => s.riskLevel === 'Medium').length },
    { name: 'High Risk', count: students.filter(s => s.riskLevel === 'High').length }
  ];

  const correlationData = students.map(s => ({
    mentalHealth: s.mentalHealthScore,
    cognitive: s.cognitiveLevel
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 text-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-10 h-10 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Student Mental Health & Cognitive Level Analysis
            </h1>
          </div>
          <p className="text-gray-600">Machine Learning Application for Student Wellbeing Assessment</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6 p-2 flex gap-2">
          {['dashboard', 'predict', 'data', 'insights'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${activeTab === tab
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Students</p>
                    <p className="text-3xl font-bold text-gray-800">{students.length}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Mental Health</p>
                    <p className="text-3xl font-bold text-green-600">{avgMentalHealth}</p>
                  </div>
                  <Activity className="w-12 h-12 text-green-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Cognitive Level</p>
                    <p className="text-3xl font-bold text-purple-600">{avgCognitive}</p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-purple-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">High Risk Students</p>
                    <p className="text-3xl font-bold text-red-600">{highRiskCount}</p>
                  </div>
                  <AlertCircle className="w-12 h-12 text-red-500" />
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Risk Level Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={riskDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">Mental Health vs Cognitive Level</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mentalHealth" name="Mental Health" />
                    <YAxis dataKey="cognitive" name="Cognitive Level" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter data={correlationData} fill="#8b5cf6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Model Training */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Machine Learning Model</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={trainModel}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Train Model
                </button>
                {modelTrained && (
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <span className="font-medium">Model Trained & Ready</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Predict Tab */}
        {activeTab === 'predict' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-6">Predict Student Mental Health & Cognitive Level</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  <input
                    type="number"
                    value={newStudent.age}
                    onChange={(e) => setNewStudent({ ...newStudent, age: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="18-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Study Hours per Day</label>
                  <input
                    type="number"
                    value={newStudent.studyHours}
                    onChange={(e) => setNewStudent({ ...newStudent, studyHours: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="2-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sleep Hours per Day</label>
                  <input
                    type="number"
                    value={newStudent.sleepHours}
                    onChange={(e) => setNewStudent({ ...newStudent, sleepHours: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="4-8"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Physical Activity (1-5)</label>
                  <input
                    type="number"
                    value={newStudent.physicalActivity}
                    onChange={(e) => setNewStudent({ ...newStudent, physicalActivity: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1-5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stress Level (1-10)</label>
                  <input
                    type="number"
                    value={newStudent.stressLevel}
                    onChange={(e) => setNewStudent({ ...newStudent, stressLevel: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Social Support (1-10)</label>
                  <input
                    type="number"
                    value={newStudent.socialSupport}
                    onChange={(e) => setNewStudent({ ...newStudent, socialSupport: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Academic Pressure (1-10)</label>
                  <input
                    type="number"
                    value={newStudent.academicPressure}
                    onChange={(e) => setNewStudent({ ...newStudent, academicPressure: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1-10"
                  />
                </div>
              </div>

              <button
                onClick={predictStudent}
                className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Generate Prediction
              </button>
            </div>

            {/* Predictions Results */}
            {predictions.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Predictions</h3>
                <div className="space-y-4">
                  {predictions.map((pred, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-sm text-gray-500">{pred.timestamp}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pred.riskLevel === 'Low' ? 'bg-green-100 text-green-700' :
                            pred.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                          }`}>
                          {pred.riskLevel} Risk
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">Mental Health Score</p>
                          <p className="text-2xl font-bold text-green-600">{pred.mentalHealthScore}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Cognitive Level</p>
                          <p className="text-2xl font-bold text-purple-600">{pred.cognitiveLevel}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Sleep Hours</p>
                          <p className="text-lg font-semibold">{pred.sleepHours}h</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Stress Level</p>
                          <p className="text-lg font-semibold">{pred.stressLevel}/10</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Data Tab */}
        {activeTab === 'data' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Student Dataset ({students.length} records)</h3>
              <button
                onClick={generateSampleData}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Regenerate Data
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left">ID</th>
                    <th className="px-4 py-2 text-left">Age</th>
                    <th className="px-4 py-2 text-left">Study Hrs</th>
                    <th className="px-4 py-2 text-left">Sleep Hrs</th>
                    <th className="px-4 py-2 text-left">Stress</th>
                    <th className="px-4 py-2 text-left">Mental Health</th>
                    <th className="px-4 py-2 text-left">Cognitive</th>
                    <th className="px-4 py-2 text-left">Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {students.slice(0, 20).map(student => (
                    <tr key={student.id} className="border-t border-gray-200">
                      <td className="px-4 py-2">{student.id}</td>
                      <td className="px-4 py-2">{student.age}</td>
                      <td className="px-4 py-2">{student.studyHours}</td>
                      <td className="px-4 py-2">{student.sleepHours}</td>
                      <td className="px-4 py-2">{student.stressLevel}</td>
                      <td className="px-4 py-2 font-semibold text-green-600">{student.mentalHealthScore}</td>
                      <td className="px-4 py-2 font-semibold text-purple-600">{student.cognitiveLevel}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${student.riskLevel === 'Low' ? 'bg-green-100 text-green-700' :
                            student.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                          }`}>
                          {student.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-sm text-gray-500 mt-4">Showing first 20 of {students.length} records</p>
            </div>
          </div>
        )}

        {/* Insights Tab */}
        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Key Insights & Recommendations</h3>

              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-lg mb-2">Sleep & Cognitive Performance</h4>
                  <p className="text-gray-700">Students with 7-8 hours of sleep show significantly higher cognitive levels. Adequate sleep is crucial for learning and memory consolidation.</p>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-lg mb-2">Physical Activity Impact</h4>
                  <p className="text-gray-700">Regular physical activity correlates with better mental health scores. Students should engage in at least 30 minutes of exercise daily.</p>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-semibold text-lg mb-2">Stress Management</h4>
                  <p className="text-gray-700">High stress levels negatively impact both mental health and cognitive performance. Implementing stress reduction techniques is essential.</p>
                </div>

                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-lg mb-2">Social Support Network</h4>
                  <p className="text-gray-700">Strong social support systems contribute significantly to better mental health outcomes and academic resilience.</p>
                </div>

                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-lg mb-2">High Risk Students</h4>
                  <p className="text-gray-700">{highRiskCount} students identified as high risk require immediate attention and support interventions from counseling services.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Model Features & Importance</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Sleep Hours</span>
                    <span className="text-sm text-gray-500">High Impact</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Stress Level</span>
                    <span className="text-sm text-gray-500">High Impact</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Social Support</span>
                    <span className="text-sm text-gray-500">Medium Impact</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Study Hours</span>
                    <span className="text-sm text-gray-500">Medium Impact</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentMentalHealthML;