import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, DownloadSimple } from '@phosphor-icons/react';

const Hero = () => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const scrollIndicatorRef = useRef(null);

    // Typewriter animation state
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const roles = [
        'Frontend Developer',
        'MERN Stack Developer'
    ];

    useEffect(() => {
        const tl = gsap.timeline({ delay: 2.5 }); // Wait for preloader

        // Content animation
        tl.fromTo(contentRef.current.children,
            { opacity: 0, y: 60, filter: "blur(10px)" },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.2,
                stagger: 0.2,
                ease: "power3.out"
            }
        );

        // Scroll indicator animation
        gsap.to(scrollIndicatorRef.current, {
            y: 10,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });
    }, []);

    // Typewriter effect
    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % roles.length;
            const fullText = roles[i];

            setText(
                isDeleting
                    ? fullText.substring(0, text.length - 1)
                    : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 50 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed, roles]);

    const scrollToAbout = () => {
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            ref={heroRef}
            id="hero"
            className="section"
            style={{
                minHeight: '100vh',
                overflow: 'visible',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: '5rem',
                paddingBottom: '4rem'
            }}
        >
            {/* Spline Background */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                opacity: 0.6
            }}>
                <iframe
                    src='https://my.spline.design/orb-A8PtputA92LaBHENPvaVm9gA/'
                    frameBorder='0'
                    width='100%'
                    height='100%'
                    style={{ border: 'none' }}
                ></iframe>
            </div>

            {/* Gradient Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at center, transparent 0%, var(--color-bg) 100%)',
                zIndex: 1,
                pointerEvents: 'none'
            }}></div>

            {/* Content */}
            <div
                ref={contentRef}
                className="container"
                style={{
                    position: 'relative',
                    zIndex: 2,
                    textAlign: 'center',
                    maxWidth: '900px'
                }}
            >
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 8vw, 6rem)',
                    fontWeight: 800,
                    lineHeight: 1.1,
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-display)'
                }}>
                    <span style={{
                        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                        fontWeight: 600,
                        display: 'block',
                        marginBottom: '0.5rem'
                    }}>
                        Hi, I'm <span className="gradient-text">Harun</span>
                    </span>
                    <span style={{
                        fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                        fontWeight: 600,
                        display: 'inline-block',
                        minHeight: 'clamp(2rem, 6vw, 4.5rem)'
                    }}>
                        {text}
                        <span style={{
                            borderRight: '3px solid var(--color-primary)',
                            animation: 'blink 0.7s infinite',
                            marginLeft: '2px'
                        }}>|</span>
                    </span>
                </h1>

                <style>{`
    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
    }

    /* Global Hero Responsiveness */
    #hero {
        padding: 0 1rem;
    }

    /* Large Screens (4K / Ultra Wide) */
    @media (min-width: 1600px) {
        #hero h1 {
            font-size: 7rem !important;
        }
        #hero p {
            font-size: 1.6rem !important;
            max-width: 900px !important;
        }
        #hero .tech-tags span {
            font-size: 1rem !important;
            padding: 0.7rem 1.4rem !important;
        }
        #hero .hero-buttons a {
            font-size: 1.2rem !important;
            padding: 1.2rem 3rem !important;
        }
    }

    /* Laptop & Tablet Landscape */
    @media (max-width: 1200px) {
        #hero h1 {
            font-size: clamp(2.2rem, 6vw, 4.5rem) !important;
        }
        #hero p {
            max-width: 600px !important;
        }
    }

    /* Tablet */
    @media (max-width: 992px) {
        #hero .container {
            padding: 0 1rem !important;
        }
        #hero h1 span:first-child {
            font-size: 1.4rem !important;
        }
        #hero p {
            font-size: 1rem !important;
        }
        #hero .tech-tags {
            margin-bottom: 1.8rem !important;
        }
        #hero .tech-tags span {
            padding: 0.45rem 0.9rem !important;
            font-size: 0.8rem !important;
        }
    }

    /* Mobile */
    @media (max-width: 768px) {
        #hero {
            min-height: auto !important;
            height: auto !important;
            overflow: visible !important;
            padding-top: 6rem !important;
            padding-bottom: 5rem !important;
        }
        
        #hero .container {
            padding: 0 1rem !important;
        }

        #hero h1 {
            font-size: clamp(1.8rem, 7vw, 3rem) !important;
        }

        #hero h1 span:first-child {
            font-size: 1.2rem !important;
        }

        #hero h1 span:nth-child(2) {
            min-height: 2.2rem !important;
        }

        #hero p {
            font-size: 0.95rem !important;
            line-height: 1.7 !important;
            padding: 0 0.5rem !important;
        }
        
        #hero .tech-tags {
            gap: 0.5rem !important;
            margin-bottom: 1.8rem !important;
        }
        
        #hero .tech-tags span {
            padding: 0.4rem 0.8rem !important;
            font-size: 0.75rem !important;
        }

        #hero .hero-buttons {
            flex-direction: column !important;
            width: 100% !important;
            gap: 1rem !important;
            padding: 0 1rem !important;
        }

        #hero .hero-buttons a {
            width: 100% !important;
            text-align: center !important;
            justify-content: center !important;
            padding: 0.9rem 1.5rem !important;
            font-size: 1rem !important;
        }
    }

    /* Small Mobile (iPhone SE / Fold / 360px) */
    @media (max-width: 480px) {
        #hero h1 {
            font-size: clamp(1.6rem, 7vw, 2.6rem) !important;
        }
        #hero p {
            font-size: 0.9rem !important;
        }
        #hero .hero-buttons a {
            padding: 0.8rem 1.2rem !important;
            font-size: 0.9rem !important;
        }
        #hero .scroll-indicator {
            bottom: 1.5rem !important;
        }
        #hero .scroll-indicator span {
            font-size: 0.75rem !important;
        }
    }

    /* Ultra Small Devices (320px) */
    @media (max-width: 360px) {
        #hero h1 {
            font-size: 1.4rem !important;
        }
        #hero p {
            font-size: 0.85rem !important;
        }
        #hero .tech-tags span {
            font-size: 0.7rem !important;
            padding: 0.35rem 0.7rem !important;
        }
    }
`}</style>


                <p style={{
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '650px',
                    margin: '0 auto 2rem',
                    lineHeight: 1.8
                }}>
                    I build fast, modern, and visually engaging web applications using
                    Next.js, React, and the MERN stack. I focus on clean UI, smooth
                    interactions, and high-performance user experiences.
                </p>

                {/* Tech Stack Highlights */}
                <div className="tech-tags" style={{
                    display: 'flex',
                    gap: '1rem',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    marginBottom: '3rem'
                }}>
                    {['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind'].map((tech, i) => (
                        <span key={i} style={{
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            background: 'var(--glass-bg)',
                            border: '1px solid var(--glass-border)',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                            color: 'var(--color-text)',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'var(--color-primary)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'var(--glass-bg)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="hero-buttons" style={{
                    display: 'flex',
                    gap: '1.5rem',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    marginTop: '1.5rem'
                }}>
                    <a
                        href="#projects"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            background: 'var(--gradient-primary)',
                            color: 'white',
                            borderRadius: 'var(--radius-full)',
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            display: 'inline-block'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-3px)';
                            e.target.style.boxShadow = 'var(--shadow-glow-strong)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        View My Work
                    </a>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            background: 'transparent',
                            border: '2px solid var(--color-primary)',
                            color: 'white',
                            borderRadius: 'var(--radius-full)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'inline-block'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'var(--color-primary)';
                            e.target.style.transform = 'translateY(-3px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        Get In Touch
                    </a>
                    <a
                        href="https://drive.google.com/file/d/1AhKleR1qQ15rlRXqolvvsM_5GpqaLYqQ/view?usp=drive_link"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            background: 'transparent',
                            border: '2px solid var(--glass-border)',
                            color: 'white',
                            borderRadius: 'var(--radius-full)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'var(--glass-bg)';
                            e.target.style.borderColor = 'var(--color-primary)';
                            e.target.style.transform = 'translateY(-3px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.borderColor = 'var(--glass-border)';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        <DownloadSimple size={20} weight="bold" />
                        Download Resume
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                className="scroll-indicator"
                ref={scrollIndicatorRef}
                onClick={scrollToAbout}
                style={{
                    position: 'absolute',
                    bottom: '3rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    opacity: 0.7,
                    transition: 'opacity 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    Scroll Down
                </span>
                <ArrowDown size={24} color="var(--color-primary)" weight="bold" />
            </div>
        </section>
    );
};

export default Hero;
