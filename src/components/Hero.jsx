import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Map, Users } from 'lucide-react';

const Hero = () => {
    return (
        <div className="container" style={{ padding: '4rem 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>

            <div style={{ marginBottom: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>
                Safety • Community • Confidence
            </div>

            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                Navigate Your World <br />
                <span style={{ color: 'var(--primary)' }}>Without Fear.</span>
            </h1>

            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.6 }}>
                Your personal safety companion. Live crowdsourced safety maps, instant SOS triggers, and a community looking out for you.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '4rem' }}>
                <Link to="/map" className="btn btn-primary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    View Safety Map <ArrowRight size={20} />
                </Link>
                <Link to="/about" className="glass btn" style={{ color: 'white', textDecoration: 'none' }}>
                    Learn More
                </Link>
            </div>

            {/* Feature Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', marginTop: '2rem' }}>

                <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'left' }}>
                    <div style={{ background: 'rgba(0, 212, 255, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                        <Map color="var(--accent)" />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Safe Routes</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time data on lighting, crowd density, and open businesses.</p>
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'left' }}>
                    <div style={{ background: 'rgba(255, 0, 127, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                        <ShieldCheck color="var(--primary)" />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Instant SOS</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>One-tap emergency alerts and "Fake Call" tools to exit safely.</p>
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'left' }}>
                    <div style={{ background: 'rgba(123, 44, 191, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                        <Users color="var(--secondary)" />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Guardian Network</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Trusted contacts are notified instantly if you veer off course.</p>
                </div>

            </div>

        </div>
    );
};

export default Hero;
