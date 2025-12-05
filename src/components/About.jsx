import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, PaintBrush, Atom, Globe, Cpu, Lightning, Rocket, Sparkle } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);
    const skillsRef = useRef(null);

    useEffect(() => {
        // Simplified animations for better performance
        gsap.fromTo(imageRef.current,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none none"
                }
            }
        );

        gsap.fromTo(contentRef.current.children,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: contentRef.current,
                    start: "top 75%",
                    toggleActions: "play none none none"
                }
            }
        );

        gsap.fromTo(skillsRef.current.children,
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: skillsRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            }
        );
    }, []);

    const skills = [
        { Icon: Code, label: 'HTML/CSS', color: 'var(--color-primary)' },
        { Icon: Atom, label: 'React', color: 'var(--color-secondary)' },
        { Icon: Lightning, label: 'JavaScript', color: 'var(--color-accent)' },
        { Icon: Cpu, label: 'Node.js', color: 'var(--color-warning)' },
        { Icon: Rocket, label: 'Next.js', color: 'var(--color-secondary)' },
        { Icon: Globe, label: 'MongoDB', color: 'var(--color-success)' },
        { Icon: PaintBrush, label: 'Express', color: 'var(--color-primary)' },
        { Icon: Sparkle, label: 'Tailwind', color: 'var(--color-accent)' }
    ];

    return (
        <section ref={sectionRef} id="about" className="section container" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'center'
        }}>
            {/* Left: Profile Image */}
            <div ref={imageRef} style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
                {/* Professional Background */}
                <div style={{
                    position: 'absolute',
                    width: '420px',
                    height: '420px',
                    borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    opacity: 0.15,
                    filter: 'blur(40px)',
                    zIndex: 0
                }}></div>

                {/* Animated Ring 1 */}
                <div style={{
                    position: 'absolute',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    border: '2px solid var(--color-primary)',
                    opacity: 0.3,
                    animation: 'pulse-ring 3s ease-in-out infinite',
                    zIndex: 0
                }}></div>

                {/* Animated Ring 2 */}
                <div style={{
                    position: 'absolute',
                    width: '450px',
                    height: '450px',
                    borderRadius: '50%',
                    border: '1px solid var(--color-secondary)',
                    opacity: 0.2,
                    animation: 'pulse-ring 3s ease-in-out infinite 0.5s',
                    zIndex: 0
                }}></div>

                {/* Floating Dots */}
                <div style={{
                    position: 'absolute',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    top: '20%',
                    right: '10%',
                    animation: 'float 4s ease-in-out infinite',
                    zIndex: 3
                }}></div>
                <div style={{
                    position: 'absolute',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--color-secondary)',
                    bottom: '25%',
                    left: '5%',
                    animation: 'float 3s ease-in-out infinite 1s',
                    zIndex: 3
                }}></div>
                <div style={{
                    position: 'absolute',
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    top: '10%',
                    left: '20%',
                    animation: 'float 5s ease-in-out infinite 0.5s',
                    zIndex: 3
                }}></div>

                <style>{`
                    @keyframes pulse-ring {
                        0%, 100% { transform: scale(1); opacity: 0.3; }
                        50% { transform: scale(1.05); opacity: 0.15; }
                    }
                    @keyframes float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-15px); }
                    }
                `}</style>

                <div className="profile-frame" style={{
                    width: '350px',
                    height: '350px',
                    borderRadius: '50%',
                    border: '4px solid transparent',
                    background: 'linear-gradient(var(--color-bg), var(--color-bg)) padding-box, var(--gradient-primary) border-box',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.2)',
                    overflow: 'hidden',
                    position: 'relative',
                    transition: 'transform 0.5s ease, box-shadow 0.5s ease',
                    zIndex: 1
                }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                        e.currentTarget.style.boxShadow = '0 0 60px rgba(139, 92, 246, 0.5), 0 0 120px rgba(139, 92, 246, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.2)';
                    }}
                >
                    <img src="https://i.ibb.co.com/Z1m74M5g/IMG-20250527-112631-2.jpg" alt="Harun" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

                    {/* Overlay gradient */}
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '40%',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                        pointerEvents: 'none'
                    }}></div>
                </div>
            </div>

            {/* Right: Bio & Skills */}
            <div ref={contentRef}>
                <div style={{ marginBottom: '1rem' }}>
                    <span style={{
                        display: 'inline-block',
                        padding: '0.4rem 1.2rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--color-secondary)',
                        marginBottom: '1rem'
                    }}>
                        👨‍💻 About Me
                    </span>
                </div>

                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-display)'
                }}>
                    Crafting Digital <span className="gradient-text">Experiences</span>
                </h2>

                <p style={{
                    fontSize: '1.1rem',
                    lineHeight: '1.8',
                    marginBottom: '1.5rem',
                    color: 'var(--color-text-secondary)'
                }}>
                    "I'm a dedicated web developer focused on creating engaging and seamless digital experiences. Leveraging modern frameworks and advanced animation techniques, I turn innovative ideas into high-performance, visually captivating web solutions."

                </p>

                <p style={{
                    fontSize: '1.05rem',
                    lineHeight: '1.8',
                    marginBottom: '2.5rem',
                    color: 'var(--color-text-secondary)'
                }}>
                    Every project is an opportunity to push boundaries and create something extraordinary.
                    I focus on performance, accessibility, and user experience to deliver exceptional results.
                </p>

                {/* Skills Grid */}
                <div>
                    <h3 style={{
                        fontSize: '1.3rem',
                        marginBottom: '1.5rem',
                        fontWeight: 600
                    }}>
                        Technologies & Tools
                    </h3>
                    <div ref={skillsRef} className="skills-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {skills.map(({ Icon, label, color }, index) => (
                            <div
                                key={index}
                                className="glass"
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.8rem',
                                    padding: '1.5rem 1rem',
                                    borderRadius: 'var(--radius-md)',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.background = 'var(--glass-bg-strong)';
                                    e.currentTarget.style.boxShadow = `0 10px 30px ${color}40`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.background = 'var(--glass-bg)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <Icon size={40} color={color} weight="duotone" />
                                <span style={{
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    color: 'var(--color-text)'
                                }}>
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

