import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, Mic, Grid, Volume2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FakeCall = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState('incoming'); // incoming, active, ended
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        let interval;
        if (status === 'active') {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleDecline = () => {
        navigate('/');
    };

    const handleAccept = () => {
        setStatus('active');
    };

    const handleEnd = () => {
        setStatus('ended');
        setTimeout(() => navigate('/'), 1000);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'linear-gradient(180deg, #2c3e50 0%, #000000 100%)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4rem 2rem',
            color: 'white'
        }}>

            {/* Top Section */}
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    background: '#9ca3af',
                    borderRadius: '50%',
                    margin: '0 auto 1rem auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                }}>
                    Dad
                </div>
                <h2 style={{ fontSize: '2rem', fontWeight: 400, marginBottom: '0.5rem' }}>Dad</h2>
                <p style={{ color: '#d1d5db' }}>
                    {status === 'incoming' ? 'iPhone' : formatTime(timer)}
                </p>
            </div>

            {/* Middle Section (Active Call Controls) */}
            {status === 'active' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', width: '100%', maxWidth: '350px' }}>
                    {[
                        { icon: Mic, label: 'Mute' },
                        { icon: Grid, label: 'Keypad' },
                        { icon: Volume2, label: 'Speaker' }
                    ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <item.icon size={24} />
                            </div>
                            <span style={{ fontSize: '0.8rem' }}>{item.label}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Bottom Section (Buttons) */}
            <div style={{ width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginBottom: '2rem' }}>

                {status === 'incoming' ? (
                    <>
                        {/* Decline */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <button
                                onClick={handleDecline}
                                style={{
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '50%',
                                    background: '#ff3b30',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}>
                                <PhoneOff size={32} color="white" />
                            </button>
                            <span>Decline</span>
                        </div>

                        {/* Accept */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <button
                                onClick={handleAccept}
                                style={{
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '50%',
                                    background: '#34c759',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}>
                                <Phone size={32} color="white" />
                            </button>
                            <span>Accept</span>
                        </div>
                    </>
                ) : (
                    /* End Call */
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                            onClick={handleEnd}
                            style={{
                                width: '70px',
                                height: '70px',
                                borderRadius: '50%',
                                background: '#ff3b30',
                                border: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer'
                            }}>
                            <PhoneOff size={32} color="white" />
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default FakeCall;
