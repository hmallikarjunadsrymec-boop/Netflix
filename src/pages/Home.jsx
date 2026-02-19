import React, { useState, useEffect } from 'react';
import { fetchMovies } from '../services/omdbService';
import { ChevronLeft, ChevronRight, Play, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MovieRow = ({ title, query }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadContent = async () => {
            try {
                const data = await fetchMovies(query);
                setMovies(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadContent();
    }, [query]);

    const slideLeft = () => {
        const slider = document.getElementById('slider-' + title);
        slider.scrollLeft = slider.scrollLeft - 500;
    };

    const slideRight = () => {
        const slider = document.getElementById('slider-' + title);
        slider.scrollLeft = slider.scrollLeft + 500;
    };

    if (loading) return null;

    return (
        <div className="movie-row" style={{ padding: '20px 0', position: 'relative' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '10px', padding: '0 4%' }}>{title}</h2>

            <div style={{ display: 'flex', alignItems: 'center', group: 'hover' }}>
                <ChevronLeft
                    onClick={slideLeft}
                    className="slider-btn"
                    size={40}
                    style={{
                        position: 'absolute',
                        left: '0',
                        zIndex: 10,
                        cursor: 'pointer',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        height: '100%',
                        opacity: 0,
                        transition: 'opacity 0.3s'
                    }}
                />

                <div
                    id={'slider-' + title}
                    style={{
                        display: 'flex',
                        overflowX: 'scroll',
                        overflowY: 'hidden',
                        whiteSpace: 'nowrap',
                        scrollBehavior: 'smooth',
                        padding: '0 4%'
                    }}
                    className="no-scrollbar"
                >
                    {movies.map((movie) => (
                        <div
                            key={movie.imdbID}
                            style={{
                                width: '200px',
                                height: '300px',
                                flexShrink: 0,
                                marginRight: '10px',
                                position: 'relative',
                                cursor: 'pointer',
                                transition: 'transform 0.3s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <img
                                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Poster'}
                                alt={movie.Title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '10px',
                                background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                                borderRadius: '0 0 4px 4px'
                            }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: '500', whiteSpace: 'normal' }}>{movie.Title}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <ChevronRight
                    onClick={slideRight}
                    className="slider-btn"
                    size={40}
                    style={{
                        position: 'absolute',
                        right: '0',
                        zIndex: 10,
                        cursor: 'pointer',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        height: '100%',
                        opacity: 0,
                        transition: 'opacity 0.3s'
                    }}
                />
            </div>

            <style>{`
        .movie-row:hover .slider-btn { opacity: 1 !important; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
        </div>
    );
};

const Navbar = ({ scrolled, onLogout, user, activeCategory, setActiveCategory }) => (
    <nav className={`glass-nav ${scrolled ? 'scrolled' : ''}`} style={{
        padding: '20px 4%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1100
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
            <h1 style={{ color: 'var(--netflix-red)', fontSize: '1.8rem', fontWeight: '900', letterSpacing: '-1px' }}>NETFLIX</h1>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', fontSize: '0.9rem', fontWeight: '400' }}>
                <li
                    style={{ cursor: 'pointer', color: activeCategory === 'all' ? 'white' : '#e5e5e5', fontWeight: activeCategory === 'all' ? 'bold' : 'normal' }}
                    onClick={() => setActiveCategory('all')}
                >Home</li>
                <li
                    style={{ cursor: 'pointer', color: activeCategory === 'series' ? 'white' : '#e5e5e5', fontWeight: activeCategory === 'series' ? 'bold' : 'normal' }}
                    onClick={() => setActiveCategory('series')}
                >TV Shows</li>
                <li
                    style={{ cursor: 'pointer', color: activeCategory === 'movie' ? 'white' : '#e5e5e5', fontWeight: activeCategory === 'movie' ? 'bold' : 'normal' }}
                    onClick={() => setActiveCategory('movie')}
                >Movies</li>
                <li
                    style={{ cursor: 'pointer', color: activeCategory === 'new' ? 'white' : '#e5e5e5', fontWeight: activeCategory === 'new' ? 'bold' : 'normal' }}
                    onClick={() => setActiveCategory('new')}
                >New & Popular</li>
            </ul>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontSize: '0.9rem' }}>{user?.name}</span>
            <button onClick={onLogout} style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
            }}>Logout</button>
        </div>
    </nav>
);

const Home = () => {
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [heroMovie, setHeroMovie] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        // Fetch a random hero movie
        const loadHero = async () => {
            try {
                const results = await fetchMovies('Avengers');
                setHeroMovie(results[0]);
            } catch (err) {
                console.error(err);
            }
        };
        loadHero();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="home-container" style={{ paddingBottom: '100px' }}>
            <Navbar scrolled={scrolled} onLogout={logout} user={user} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

            {/* Hero Section */}
            <section className="hero" style={{
                height: '90vh',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                padding: '0 4%',
                background: `linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%), url(${heroMovie?.Poster}) no-repeat center/cover`,
                marginBottom: '-100px'
            }}>
                <div style={{ maxWidth: '600px' }}>
                    <h1 style={{ fontSize: '4rem', fontWeight: '700', marginBottom: '20px' }}>{heroMovie?.Title}</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#e5e5e5' }}>
                        Unleash the power of the most iconic superheroes in cinematic history. Experience the thrill of epic battles and world-saving adventures.
                    </p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button className="btn-white" style={{
                            backgroundColor: 'white',
                            color: 'black',
                            border: 'none',
                            padding: '12px 30px',
                            borderRadius: '4px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '1.1rem',
                            cursor: 'pointer'
                        }}><Play fill="black" /> Play</button>
                        <button className="btn-grey" style={{
                            backgroundColor: 'rgba(109, 109, 110, 0.7)',
                            color: 'white',
                            border: 'none',
                            padding: '12px 30px',
                            borderRadius: '4px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '1.1rem',
                            cursor: 'pointer'
                        }}><Info /> More Info</button>
                    </div>
                </div>
            </section>

            {/* Rows */}
            <div style={{ position: 'relative', zIndex: 10 }}>
                {activeCategory === 'all' && (
                    <>
                        <MovieRow title="Trending Now" query="Batman" />
                        <MovieRow title="Action Blockbusters" query="Mission" />
                        <MovieRow title="Sci-Fi Favorites" query="Star Wars" />
                    </>
                )}
                {activeCategory === 'movie' && (
                    <>
                        <MovieRow title="Popular Movies" query="Marvel" />
                        <MovieRow title="Oscar Winners" query="Drama" />
                        <MovieRow title="Comedy Hits" query="Comedy" />
                    </>
                )}
                {activeCategory === 'series' && (
                    <>
                        <MovieRow title="Binge-Worthy TV" query="Friends" />
                        <MovieRow title="Crime Dramas" query="Breaking" />
                        <MovieRow title="Mockumentaries" query="Office" />
                    </>
                )}
                {activeCategory === 'new' && (
                    <>
                        <MovieRow title="New Releases" query="2024" />
                        <MovieRow title="Coming Soon" query="2025" />
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
