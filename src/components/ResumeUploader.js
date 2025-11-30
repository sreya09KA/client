import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

function ResumeUploader() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !jobDescription) {
      alert("Please select a file AND paste a Job Description!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_description', jobDescription);

    try {
      const response = await fetch('http://127.0.0.1:5000/analyze', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  // Chart Data
  const data = result ? [
    { name: 'Match', value: result.score },
    { name: 'Missing', value: 100 - result.score }
  ] : [];

  const COLORS = ['#00C49F', '#FF8042']; 

  return (
    <div className="dashboard-container">
      <h2>AI Resume Scanner & Analyzer</h2>
      
      {/* --- INPUT SECTION --- */}
      <div className="input-section">
        
        {/* Left: Job Description */}
        <div className="input-group">
          <h3>1. Job Description</h3>
          <textarea 
            className="custom-textarea"
            rows="10" 
            placeholder="Paste the Job Description (JD) text here..." 
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
        
        {/* Right: Upload & Button */}
        <div className="input-group">
          <h3>2. Upload Resume</h3>
          <div className="file-input-wrapper">
             <input type="file" accept=".pdf" onChange={handleFileChange} />
             <p style={{marginTop: '10px', fontSize: '12px', color: '#666'}}>Supported format: PDF only</p>
          </div>
          
          <button className="analyze-btn" onClick={handleUpload} disabled={loading}>
            {loading ? "Analyzing Skills..." : "Analyze Match Score 🚀"}
          </button>
        </div>
      </div>

      {/* --- RESULTS SECTION --- */}
      {result && (
        <div className="results-section">
          
          {/* Chart Area */}
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* The Text in the middle of the Donut */}
            <div className="score-text">
              {result.score}%
            </div>
            <p style={{textAlign: 'center', color: '#666'}}>Match Score</p>
          </div>

          {/* Missing Keywords Area */}
          <div className="keywords-box">
            <h3 className="keywords-title">⚠️ Missing Keywords</h3>
            <p style={{fontSize: '14px', color: '#555'}}>
              The AI found that your resume is missing these key skills mentioned in the job description:
            </p>
            
            <div className="keyword-list">
              {result.missing_keywords.length > 0 ? (
                result.missing_keywords.map((word, index) => (
                  <span key={index} className="keyword-chip">
                    {word}
                  </span>
                ))
              ) : (
                <div className="success-message">
                  Amazing! Your resume matches all major keywords!
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default ResumeUploader;