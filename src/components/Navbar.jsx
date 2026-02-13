import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldAlert, PhoneIncoming, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '50%' }}>
             <ShieldAlert size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #fff, #ff007f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Guardian Angel
          </span>
        </Link>
        
        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/map" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <MapPin size={18} /> Safety Map
          </Link>
          <Link to="/fake-call" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <PhoneIncoming size={18} /> Fake Call
          </Link>
          <Link to="/sos" className="btn btn-danger" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            SOS MODE
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
