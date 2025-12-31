import React from 'react';
import { Link } from 'react-router-dom';
import { Upload, FileText, CheckCircle, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', marginBottom: '6rem' }} className="animate-fade-in">
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--accent-primary)',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                    fontSize: '0.9rem'
                }}>
                    ✨ Powered by Google Gemini AI
                </div>
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '800',
                    lineHeight: '1.1',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #fff, #94a3b8)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent'
                }}>
                    Optimize Your Resume <br /> with <span style={{ color: 'var(--accent-primary)' }}>AI Precision</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                    Get instant feedback, ATS scoring, and skill gap analysis to land your dream internship.
                    Upload your resume and let our AI do the rest.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '12px 32px' }}>
                        Analyze My Resume <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                    </Link>
                    <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '12px 32px' }}>
                        Login
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <FeatureCard
                    icon={<Upload size={32} color="var(--accent-primary)" />}
                    title="Instant Analysis"
                    desc="Upload your PDF and get a comprehensive breakdown in seconds."
                />
                <FeatureCard
                    icon={<CheckCircle size={32} color="var(--success)" />}
                    title="ATS Scoring"
                    desc="See how well your resume parses against industry standard tracking systems."
                />
                <FeatureCard
                    icon={<FileText size={32} color="#a855f7" />}
                    title="Actionable Feedback"
                    desc="Receive specific, AI-generated suggestions to improve impact and clarity."
                />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="card" style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '1rem' }}>{icon}</div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{desc}</p>
    </div>
);

export default Home;
