import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { extractTextFromPdf } from '../utils/DocumentProcessor';
import { analyzeResume } from '../utils/AiAnalyzer';
import { Upload, CheckCircle, AlertTriangle, XCircle, RefreshCw } from 'lucide-react';

const Dashboard = () => {
    const { currentUser } = useAuth();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected && selected.type === 'application/pdf') {
            setFile(selected);
            setError('');
        } else {
            setError('Please select a valid PDF file.');
            setFile(null);
        }
    };

    const processResume = async () => {
        if (!file) return;
        setLoading(true);
        setError('');

        try {
            // 1. Extract Text
            const text = await extractTextFromPdf(file);

            // 2. Analyze with AI
            const result = await analyzeResume(text);
            setAnalysis(result);

            // TODO: Save to Firestore (Future enhancement)

        } catch (err) {
            console.error(err);
            setError('Analysis failed. ' + err.message);
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome, {currentUser.email}</p>
                </div>
                {analysis && (
                    <button onClick={() => { setAnalysis(null); setFile(null); }} className="btn btn-secondary">
                        <RefreshCw size={18} style={{ marginRight: '8px' }} /> New Scan
                    </button>
                )}
            </header>

            {!analysis ? (
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem', borderStyle: 'dashed', borderWidth: '2px' }}>
                    <Upload size={48} color="var(--accent-primary)" style={{ marginBottom: '1.5rem' }} />
                    <h2 style={{ marginBottom: '1rem' }}>Upload your Resume</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Upload your resume in PDF format to get instant AI feedback.</p>

                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        id="resume-upload"
                    />
                    <label htmlFor="resume-upload" className="btn btn-secondary" style={{ cursor: 'pointer', marginBottom: '1rem', display: 'inline-block' }}>
                        Select PDF File
                    </label>

                    {file && (
                        <div style={{ marginTop: '1rem' }}>
                            <p style={{ fontWeight: '600' }}>{file.name}</p>
                            <button onClick={processResume} className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
                                {loading ? 'Analyzing...' : 'Analyze Resume'}
                            </button>
                        </div>
                    )}

                    {error && <p style={{ color: 'var(--danger)', marginTop: '1rem' }}>{error}</p>}
                </div>
            ) : (
                <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
                    {/* Score Section */}
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>ATS Compatibility Score</div>
                        <div style={{
                            fontSize: '4rem',
                            fontWeight: '800',
                            color: analysis.atsScore > 70 ? 'var(--success)' : (analysis.atsScore > 40 ? 'var(--warning)' : 'var(--danger)')
                        }}>
                            {analysis.atsScore}/100
                        </div>
                        <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', maxWidth: '300px', margin: '1rem auto' }}>
                            <div style={{
                                height: '100%',
                                width: `${analysis.atsScore}%`,
                                background: analysis.atsScore > 70 ? 'var(--success)' : (analysis.atsScore > 40 ? 'var(--warning)' : 'var(--danger)'),
                                borderRadius: '10px',
                                transition: 'width 1s ease'
                            }}></div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {/* Improvement Tips */}
                        <div className="card">
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <CheckCircle color="var(--accent-primary)" /> Key Strengths
                            </h3>
                            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                {analysis.keyStrengths?.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="card">
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <AlertTriangle color="var(--warning)" /> Improvement Areas
                            </h3>
                            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                {analysis.improvementTips?.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Missing Skills */}
                    <div className="card">
                        <h3 style={{ marginBottom: '1rem' }}>Missing Keywords / Skills</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {analysis.missingSkills?.map((skill, i) => (
                                <span key={i} style={{
                                    padding: '4px 12px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    color: 'var(--danger)',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem'
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="card">
                        <h3 style={{ marginBottom: '1rem' }}>Quick Summary</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{analysis.summary}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
