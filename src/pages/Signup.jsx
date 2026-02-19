import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const validateForm = () => {
        if (!name || name.length < 2) {
            setError('Please enter your name.');
            return false;
        }
        if (!email || !email.includes('@')) {
            setError('Please enter a valid email address.');
            return false;
        }
        if (!password || password.length < 6) {
            setError('Password must be at least 6 characters.');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) return;

        setLoading(true);
        try {
            await signup(name, email, password);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-wrapper" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-0749f03b566a/86830113-33e3-4d9b-9a4c-20cd3923fc8f/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg")',
            backgroundSize: 'cover'
        }}>
            <div className="login-card" style={{
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                padding: '60px 68px 40px',
                width: '450px',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <h1 style={{ marginBottom: '28px', fontSize: '32px', fontWeight: '700' }}>Sign Up</h1>

                {error && <div className="error-text" style={{
                    backgroundColor: '#e87c03',
                    color: 'white',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    marginBottom: '16px',
                    fontSize: '14px'
                }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={loading}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        className="btn-netflix"
                        style={{ width: '100%', marginTop: '24px', padding: '16px' }}
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div style={{ marginTop: '60px', color: '#737373' }}>
                    Already have an account? <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Sign in now.</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
