import React, { useState } from 'react';

const SOSButton = () => {
    const [active, setActive] = useState(false);

    return (
        <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
            <h1 style={{ color: 'var(--danger)' }}>EMERGENCY MODE</h1>
            <button
                className="animate-pulse-glow"
                style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'var(--danger)',
                    color: 'white',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}
                onClick={() => setActive(!active)}
            >
                {active ? 'STOP' : 'SOS'}
            </button>
            <p style={{ color: 'var(--text-muted)' }}>Press to emit alarm and notify contacts.</p>
        </div>
    );
};

export default SOSButton;
