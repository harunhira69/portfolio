import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, MapPin } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
    const sectionRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(cardRef.current,
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none none"
                }
            }
        );
    }, []);

    return (
        <section ref={sectionRef} id="education" className="section container" style={{
            paddingTop: '5rem',
            paddingBottom: '5rem'
        }}>
            {/* Section Header */}
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <span style={{
                    display: 'inline-block',
                    padding: '0.4rem 1.2rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--color-secondary)',
                    marginBottom: '1.5rem'
                }}>
                    🎓 Education
                </span>
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '1rem',
                    fontFamily: 'var(--font-display)'
                }}>
                    Academic <span className="gradient-text">Background</span>
                </h2>
                <p style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '1.1rem',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    My educational journey in Computer Science and Engineering.
                </p>
            </div>

            {/* Education Card */}
            <div
                ref={cardRef}
                className="glass-strong"
                style={{
                    maxWidth: '700px',
                    margin: '0 auto',
                    padding: '2.5rem',
                    borderRadius: 'var(--radius-lg)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(124, 58, 237, 0.3)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            >
                {/* Decorative gradient */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '4px',
                    height: '100%',
                    background: 'var(--gradient-primary)'
                }}></div>

                {/* Icon */}
                <div style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    boxShadow: '0 10px 30px rgba(124, 58, 237, 0.4)'
                }}>
                    <GraduationCap size={36} color="white" weight="duotone" />
                </div>

                {/* Degree Title */}
                <h3 style={{
                    fontSize: '1.6rem',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-display)',
                    color: 'var(--color-text)'
                }}>
                    B.Sc. in Computer Science & Engineering
                </h3>

                {/* University Name */}
                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    marginBottom: '1.5rem'
                }}>
                    Pundra University of Science & Technology
                </p>

                {/* Details */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                    marginBottom: '1.5rem'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--color-text-secondary)'
                    }}>
                        <Calendar size={20} color="var(--color-secondary)" weight="duotone" />
                        <span>Currently Studying</span>
                    </div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--color-text-secondary)'
                    }}>
                        <MapPin size={20} color="var(--color-secondary)" weight="duotone" />
                        <span>Bangladesh</span>
                    </div>
                </div>

                {/* Status Badge */}
                <span style={{
                    display: 'inline-block',
                    padding: '0.5rem 1.2rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: 'var(--color-success)',
                    fontSize: '0.85rem',
                    fontWeight: 600
                }}>
                    🎯 In Progress
                </span>

                {/* Description */}
                <p style={{
                    marginTop: '1.5rem',
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.7',
                    fontSize: '0.95rem'
                }}>
                    Pursuing a Bachelor's degree in Computer Science & Engineering,
                    focusing on software development, web technologies, and modern
                    programming practices. Combining academic knowledge with hands-on
                    project experience to build real-world applications.
                </p>
            </div>
        </section>
    );
};

export default Education;
