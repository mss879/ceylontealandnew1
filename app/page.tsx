'use client';

import PillNav from '@/components/PillNav';
import MagicBento from '@/components/MagicBento';
import TimelineDemo from '@/components/TimelineDemo';
import JournalSection from '@/components/JournalSection';
import Footer from '@/components/Footer';
import CardSwap, { Card } from '@/components/CardSwap';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const logoRef = useRef<HTMLImageElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const leftImageRef = useRef<HTMLImageElement>(null);
  const rightImageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const typingIntervalRef = useRef<number | null>(null);
  const [displayText, setDisplayText] = useState('');
  const hasAnimatedRef = useRef(false);
  
  const fullText = "We bring you the authentic taste of Sri Lanka's finest tea, cultivated with care and passion in our island's highland estates. Experience the difference that generations of expertise makes.";

  useEffect(() => {
    // Set initial states
    if (logoRef.current) {
      gsap.set(logoRef.current, { x: -100, opacity: 0 });
    }
    if (headingRef.current) {
      gsap.set(headingRef.current, { x: -100, opacity: 0 });
    }
    if (descriptionRef.current) {
      gsap.set(descriptionRef.current, { x: -100, opacity: 0 });
    }

    // Animate from left to right
    const timeline = gsap.timeline({ delay: 0.1 });
    
    if (logoRef.current) {
      timeline.to(logoRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.easeOut'
      }, 0);
    }

    if (headingRef.current) {
      timeline.to(headingRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.easeOut'
      }, 0);
    }

    if (descriptionRef.current) {
      timeline.to(descriptionRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.easeOut'
      }, 0);
    }
  }, []);

  useEffect(() => {
    if (textRef.current) {
      gsap.set(textRef.current, { opacity: 0 });
    }
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const playAnimation = () => {
      if (leftImageRef.current) {
        gsap.set(leftImageRef.current, { x: -400, opacity: 0 });
        gsap.to(leftImageRef.current, {
          x: -50,
          opacity: 1,
          duration: 1,
          ease: 'power2.easeOut'
        });
      }

      if (rightImageRef.current) {
        gsap.set(rightImageRef.current, { x: 400, opacity: 0 });
        gsap.to(rightImageRef.current, {
          x: 50,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: 'power2.easeOut'
        });
      }

      if (textRef.current) {
        gsap.set(textRef.current, { opacity: 0 });
        gsap.to(textRef.current, {
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          ease: 'power2.out'
        });
      }

      let currentIndex = 0;
      setDisplayText('');
      
      if (typingIntervalRef.current !== null) {
        window.clearInterval(typingIntervalRef.current);
      }
      
      typingIntervalRef.current = window.setInterval(() => {
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          if (typingIntervalRef.current !== null) {
            window.clearInterval(typingIntervalRef.current);
            typingIntervalRef.current = null;
          }
        }
      }, 10);
    };

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: () => {
        if (!hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          playAnimation();
        }
      }
    });

    return () => {
      if (typingIntervalRef.current !== null) {
        window.clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
      trigger.kill();
    };
  }, [fullText]);

  return (
    <>
    <header
      className="relative overflow-hidden rounded-3xl"
      style={{
        willChange: 'transform',
        opacity: 1,
        transform: 'none',
        width: 'calc(100% - 8px)',
        height: 'calc(-8px + 100vh)',
        margin: '4px'
      }}
    >
      <div className="relative w-full h-full">
        <div
          className="absolute inset-0"
          style={{ position: 'absolute', borderRadius: 'inherit', inset: '0px' }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="block w-full h-full object-cover object-center"
            style={{ borderRadius: 'inherit' }}
            webkit-playsinline="true"
            x5-playsinline="true"
          >
            <source src="/ceylonhero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div
          className="absolute inset-0"
          style={{
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(6px)',
            zIndex: 1
          }}
        ></div>
        
        <div className="absolute top-[3em] left-0 right-0 z-[1000] flex justify-between items-center px-8">
          <div className="flex items-center">
            <img
              ref={logoRef}
              src="/clogo.png"
              alt="Ceylon Tea Logo"
              className="h-12 w-auto"
              style={{ opacity: 0, transform: 'translateX(-100px)' }}
            />
          </div>
          <div className="flex justify-end">
            <PillNav
              items={[
                { label: 'HOME', href: '/' },
                { label: 'CEYLON TEA', href: '/ceylon-tea' },
                { label: 'ABOUT US', href: '/about' },
                { label: 'EVENTS', href: '/events' },
                { label: 'OUR TEA', href: '/our-tea' },
                { label: 'Branding', href: '/branding' },
                { label: 'Contact Us', href: '/contact' }
              ]}
              activeHref="/"
              baseColor="#ffffff"
              pillColor="#060010"
              hoveredPillTextColor="#060010"
              pillTextColor="#ffffff"
            />
          </div>
        </div>

        <div className="relative z-20 flex flex-col h-full">
          <div className="flex-1 flex items-end"></div>
          <div className="pb-32 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <div
                  className="mb-0"
                  style={{ opacity: 1, transform: 'none', willChange: 'transform' }}
                >
                  <h1
                    ref={headingRef}
                    className="text-6xl md:text-7xl lg:text-8xl leading-tight tracking-tight font-light"
                    style={{ color: 'rgb(224, 228, 229)', opacity: 0, transform: 'translateX(-100px)' }}
                  >
                    Pure Ceylon.<br />Endless Possibilities.
                  </h1>
                </div>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ opacity: 1, transform: 'none', willChange: 'transform' }}
              >
                <p
                  ref={descriptionRef}
                  className="text-[16px] leading-[1.5]"
                  style={{ color: 'rgb(224, 228, 229)', opacity: 0, transform: 'translateX(-100px)' }}
                >
                  100% Ceylon tea, blended and packed to spec for retailers, importers, and hospitality.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
        >
          <div
            style={{
              backgroundImage: 'url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")',
              opacity: 0.2,
              inset: '-200%',
              width: '400%',
              height: '400%',
              position: 'absolute',
              willChange: 'transform',
              transform: 'translateX(-10%) translateY(10%)'
            }}
          ></div>
        </div>
      </div>
    </header>

    <section ref={sectionRef} className="section">
      <img 
        src="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png" 
        loading="lazy" 
        sizes="(max-width: 1361px) 100vw, 1361px" 
        srcSet="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-500.png 500w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-800.png 800w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-1080.png 1080w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png 1361w" 
        alt="" 
        className="background"
      />
      <div className="padding-global">
        <div 
          data-w-id="e8a99ab3-9356-2f39-f9c0-65764c4fa42a" 
          style={{ opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} 
          className="container-medium"
        >
          <img 
            ref={leftImageRef}
            src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=400&fit=crop" 
            loading="lazy" 
            style={{ opacity: 0 }} 
            data-w-id="1d9bb1e8-4aa7-35ab-b68f-c01a5f7e4396" 
            alt="Ceylon tea plantation" 
            className="tumbnail-shoot"
          />
          <div className="section-tittle center">
              <div className="text">
              <h3 ref={textRef} className="heading-style-h3 center" style={{ textAlign: 'justify' }} aria-label="We bring you the authentic taste of Sri Lanka's finest tea, cultivated with care and passion in our island's highland estates. Experience the difference that generations of expertise makes.">
                {displayText}
              </h3>
            </div>
          </div>
          <img 
            ref={rightImageRef}
            className="tumbnail-shoot _2" 
            src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop" 
            alt="Tea cups and leaves" 
            style={{ opacity: 0 }} 
            sizes="(max-width: 1200px) 100vw, 1200px" 
            data-w-id="f6568cdd-a414-2004-7069-a65cfb99e0e0" 
            loading="lazy"
          />
        </div>

        {/* Statistics Section */}
        <div ref={statsRef} className="framer-2452cs" data-framer-name="data" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0', marginTop: '0rem', marginBottom: '-4rem' }}>
          <div className="framer-10yza7k-container">
            <div className="framer-JoMG8 framer-4r8gD framer-42nerh framer-v-42nerh" data-border="true" data-framer-name="Variant 1" style={{ borderBottomWidth: '0px', borderColor: 'rgb(215, 215, 215)', borderLeftWidth: '1px', borderRightWidth: '0px', borderStyle: 'solid', borderTopWidth: '0px', width: '100%', padding: '2rem 2rem 0.5rem 2rem' }}>
              <div className="framer-15zaxva-container">
                <p style={{ margin: '0px', color: 'rgb(17, 17, 17)', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '42px', fontStyle: 'normal', letterSpacing: '-0.06em', lineHeight: '120%' }}>100%</p>
              </div>
              <div className="framer-ycazhf" data-framer-name="Pure Ceylon Tea" data-framer-component-type="RichTextContainer" style={{ transform: 'none', marginTop: '1rem' }}>
                <p className="framer-text framer-styles-preset-k6znui" style={{ color: 'rgb(77, 77, 77)', textAlign: 'center', fontSize: '16px', lineHeight: '1.5' }}>Pure Ceylon Tea Quality</p>
              </div>
            </div>
          </div>

          <div className="framer-cx7rsn-container">
            <div className="framer-JoMG8 framer-4r8gD framer-42nerh framer-v-42nerh" data-border="true" data-framer-name="Variant 1" style={{ borderBottomWidth: '0px', borderColor: 'rgb(215, 215, 215)', borderLeftWidth: '1px', borderRightWidth: '0px', borderStyle: 'solid', borderTopWidth: '0px', width: '100%', padding: '2rem' }}>
              <div className="framer-15zaxva-container">
                <p style={{ margin: '0px', color: 'rgb(17, 17, 17)', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '42px', fontStyle: 'normal', letterSpacing: '-0.06em', lineHeight: '120%' }}>5+</p>
              </div>
              <div className="framer-ycazhf" data-framer-name="Tea Varieties" data-framer-component-type="RichTextContainer" style={{ transform: 'none', marginTop: '1rem' }}>
                <p className="framer-text framer-styles-preset-k6znui" style={{ color: 'rgb(77, 77, 77)', textAlign: 'center', fontSize: '16px', lineHeight: '1.5' }}>Tea varieties: Black, Green, Herbal & Flavoured</p>
              </div>
            </div>
          </div>

          <div className="framer-p3jrve-container">
            <div className="framer-JoMG8 framer-4r8gD framer-42nerh framer-v-42nerh" data-border="true" data-framer-name="Variant 1" style={{ borderBottomWidth: '0px', borderColor: 'rgb(215, 215, 215)', borderLeftWidth: '1px', borderRightWidth: '0px', borderStyle: 'solid', borderTopWidth: '0px', width: '100%', padding: '2rem' }}>
              <div className="framer-15zaxva-container">
                <p style={{ margin: '0px', color: 'rgb(17, 17, 17)', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '42px', fontStyle: 'normal', letterSpacing: '-0.06em', lineHeight: '120%' }}>Global</p>
              </div>
              <div className="framer-ycazhf" data-framer-name="Export Reach" data-framer-component-type="RichTextContainer" style={{ transform: 'none', marginTop: '1rem' }}>
                <p className="framer-text framer-styles-preset-k6znui" style={{ color: 'rgb(77, 77, 77)', textAlign: 'center', fontSize: '16px', lineHeight: '1.5' }}>Worldwide export & private-label solutions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Learn More Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6rem', marginBottom: '2rem' }}>
          <button
            style={{
              padding: '14px 32px',
              fontSize: '16px',
              fontWeight: '500',
              color: '#ffffff',
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.9), rgba(22, 163, 74, 0.9))',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(34, 197, 94, 0.2)',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 25px rgba(34, 197, 94, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(34, 197, 94, 0.2)';
            }}
            onClick={() => {
              // Scroll to bento grid section or navigate
              const bentoSection = document.querySelector('.bento-section');
              if (bentoSection) {
                bentoSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </section>

    {/* Exclusive Brands Section */}
    <section className="py-20 bg-background relative overflow-hidden">
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-100px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(calc(100vh + 100px)) translateX(var(--drift)) rotate(var(--rotation));
            opacity: 0;
          }
        }
        
        .falling-leaf {
          animation: fall var(--duration) linear infinite;
          animation-delay: var(--delay);
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none" aria-hidden="true">
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '5%', width: '40px', height: '35px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1px)', '--duration': '12s', '--delay': '0s', '--drift': '100px', '--rotation': '360deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '15%', width: '35px', height: '30px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.5px)', '--duration': '15s', '--delay': '2s', '--drift': '-80px', '--rotation': '450deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '25%', width: '45px', height: '40px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1.2px)', '--duration': '13s', '--delay': '4s', '--drift': '120px', '--rotation': '540deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '35%', width: '30px', height: '28px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.8px)', '--duration': '14s', '--delay': '1s', '--drift': '-60px', '--rotation': '320deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '45%', width: '38px', height: '33px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1px)', '--duration': '16s', '--delay': '3s', '--drift': '90px', '--rotation': '400deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '55%', width: '42px', height: '37px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1.1px)', '--duration': '12.5s', '--delay': '5s', '--drift': '-110px', '--rotation': '380deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '65%', width: '36px', height: '32px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.9px)', '--duration': '13.5s', '--delay': '2.5s', '--drift': '70px', '--rotation': '420deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '75%', width: '33px', height: '30px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.7px)', '--duration': '15.5s', '--delay': '4.5s', '--drift': '-90px', '--rotation': '340deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '85%', width: '44px', height: '38px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1.3px)', '--duration': '14.5s', '--delay': '1.5s', '--drift': '100px', '--rotation': '480deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '95%', width: '39px', height: '34px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1px)', '--duration': '13s', '--delay': '3.5s', '--drift': '-70px', '--rotation': '360deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '10%', width: '37px', height: '33px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.9px)', '--duration': '16.5s', '--delay': '6s', '--drift': '85px', '--rotation': '390deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '30%', width: '41px', height: '36px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1.1px)', '--duration': '12s', '--delay': '0.5s', '--drift': '-95px', '--rotation': '440deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '50%', width: '34px', height: '31px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.8px)', '--duration': '14s', '--delay': '2s', '--drift': '110px', '--rotation': '370deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '70%', width: '46px', height: '40px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(1.2px)', '--duration': '15s', '--delay': '4s', '--drift': '-85px', '--rotation': '410deg' } as React.CSSProperties} />
        <img src="/leaf%20animation.png" alt="" className="falling-leaf absolute" style={{ left: '90%', width: '32px', height: '29px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25)) blur(0.6px)', '--duration': '13.5s', '--delay': '5.5s', '--drift': '75px', '--rotation': '350deg' } as React.CSSProperties} />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center pt-5">
          <h1 className="font-playfair text-5xl md:text-5xl font-bold text-foreground pt-3 pb-12">OUR EXCLUSIVE BRAND&apos;S</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pb-8">
          <div className="flex flex-col items-center">
            <a href="https://zenzurceylon.com/" target="_blank" rel="noopener noreferrer" className="block">
              <img src="/zenzur-logo.png" alt="Zenzur Logo" className="mx-auto mb-4 max-w-full h-auto scale-90 md:scale-100 transition-transform" />
              <h4 className="text-center font-bold text-xl">ZENZUR</h4>
            </a>
          </div>
          <div className="flex flex-col items-center">
            <a href="./Item.html" target="_blank" rel="noopener noreferrer" className="block">
              <img src="/rivon-logo.png" alt="Rivon Logo" className="mx-auto mb-4 max-w-full h-auto scale-90 md:scale-100 transition-transform" />
              <h4 className="text-center font-bold text-xl">RIVON</h4>
            </a>
          </div>
          <div className="flex flex-col items-center">
            <a href="https://sundelmar.ru/" target="_blank" rel="noopener noreferrer" className="block">
              <img src="/sun-delmar-logo.png" alt="Sun Delmar Logo" className="mx-auto mb-4 max-w-full h-auto scale-90 md:scale-100 transition-transform" />
              <h4 className="text-center font-bold text-xl">SUN DELMAR</h4>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Why Choose Ceylon Tea Land Section */}
    <section className="py-20 relative overflow-hidden">
      <img 
        src="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png" 
        loading="lazy" 
        sizes="(max-width: 1361px) 100vw, 1361px" 
        srcSet="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-500.png 500w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-800.png 800w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-1080.png 1080w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png 1361w" 
        alt="" 
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1
        }}
      />
      <div className="container mx-auto px-4" style={{ position: 'relative', zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-6 pt-2">
            <div className="space-y-4">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground leading-tight">Why Choose Ceylon Tea Land</h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                We bring you the authentic taste of Sri Lanka's finest tea, cultivated with care and passion in our island's highland estates. Experience the difference that generations of expertise makes.
              </p>
            </div>
            <div className="lg:hidden relative mt-2 h-[340px] sm:h-[370px] overflow-visible">
              <CardSwap
                width={380}
                height={300}
                cardDistance={40}
                verticalDistance={50}
                delay={3000}
                pauseOnHover={true}
                skewAmount={6}
                easing="elastic"
              >
                <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.12),transparent_60%)] opacity-70"></span>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf w-7 h-7 text-emerald-200">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                    </svg>
                  </div>
                  <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">100% Pure Ceylon</h3>
                  <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Sourced directly from Sri Lanka's finest highland gardens for authentic flavor in every cup.</p>
                  <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
                </Card>
                <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.10),transparent_62%)] opacity-70"></span>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-7 h-7 text-emerald-200">
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                      <circle cx="12" cy="8" r="6"></circle>
                    </svg>
                  </div>
                  <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Premium Quality</h3>
                  <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Hand-picked leaves processed with precision to meet uncompromising export-grade standards.</p>
                  <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
                </Card>
                <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,255,255,0.09),transparent_68%)] opacity-70"></span>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe w-7 h-7 text-emerald-200">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                      <path d="M2 12h20"></path>
                    </svg>
                  </div>
                  <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Global Reach</h3>
                  <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Reliable international logistics ensure peak freshness for customers worldwide.</p>
                  <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
                </Card>
                <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(255,255,255,0.11),transparent_64%)] opacity-70"></span>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-7 h-7 text-emerald-200">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                    </svg>
                  </div>
                  <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Traditional Heritage</h3>
                  <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Generational craftsmanship blending legacy methods with modern quality stewardship.</p>
                  <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
                </Card>
              </CardSwap>
            </div>
            <div className="flex flex-col gap-3 mt-5">
              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf w-6 h-6 text-primary mt-0.5 flex-shrink-0">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                </svg>
                <div className="leading-snug">
                  <h4 className="font-semibold text-base md:text-lg">Sustainable Practices</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Our commitment to environmental responsibility ensures future generations can enjoy Ceylon tea.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-6 h-6 text-primary mt-0.5 flex-shrink-0">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                  <circle cx="12" cy="8" r="6"></circle>
                </svg>
                <div className="leading-snug">
                  <h4 className="font-semibold text-base md:text-lg">Award-Winning Quality</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Recognized internationally for our exceptional tea quality and innovative blending techniques.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block relative lg:mt-0 mt-8 h-[460px] md:h-[480px] overflow-visible">
            <CardSwap
              width={400}
              height={300}
              cardDistance={40}
              verticalDistance={50}
              delay={3000}
              pauseOnHover={true}
              skewAmount={6}
              easing="elastic"
            >
              <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.12),transparent_60%)] opacity-70"></span>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf w-7 h-7 text-emerald-200">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </svg>
                </div>
                <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">100% Pure Ceylon</h3>
                <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Sourced directly from Sri Lanka's finest highland gardens for authentic flavor in every cup.</p>
                <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
              </Card>
              <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.10),transparent_62%)] opacity-70"></span>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-7 h-7 text-emerald-200">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                    <circle cx="12" cy="8" r="6"></circle>
                  </svg>
                </div>
                <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Premium Quality</h3>
                <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Hand-picked leaves processed with precision to meet uncompromising export-grade standards.</p>
                <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
              </Card>
              <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,255,255,0.09),transparent_68%)] opacity-70"></span>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe w-7 h-7 text-emerald-200">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
                <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Global Reach</h3>
                <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Reliable international logistics ensure peak freshness for customers worldwide.</p>
                <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
              </Card>
              <Card className="group flex flex-col items-center text-center rounded-2xl p-8 bg-gradient-to-br from-emerald-800 via-emerald-850 to-emerald-900/95 text-emerald-50 border border-emerald-500/25 shadow-[0_4px_16px_-2px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm overflow-hidden transition-colors">
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(255,255,255,0.11),transparent_64%)] opacity-70"></span>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600/15 ring-1 ring-emerald-400/30 shadow-inner backdrop-blur-sm transition-all duration-500 group-hover:shadow-emerald-400/30 group-hover:ring-emerald-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-7 h-7 text-emerald-200">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                  </svg>
                </div>
                <h3 className="relative text-xl font-semibold tracking-tight mb-3 font-playfair">Traditional Heritage</h3>
                <p className="relative text-emerald-100/90 text-sm leading-relaxed max-w-xs">Generational craftsmanship blending legacy methods with modern quality stewardship.</p>
                <div className="relative mt-6 h-px w-14 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"></div>
              </Card>
            </CardSwap>
          </div>
        </div>
      </div>
    </section>

    {/* Why Us Section */}
    <section style={{ paddingTop: '120px', paddingBottom: '80px', width: '100%', position: 'relative', overflow: 'hidden' }}>
      <img 
        src="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png" 
        loading="lazy" 
        sizes="(max-width: 1361px) 100vw, 1361px" 
        srcSet="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-500.png 500w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-800.png 800w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-1080.png 1080w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png 1361w" 
        alt="" 
        className="background"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
      />
      <div className="max-w-7xl mx-auto pt-4 pb-16 px-4 md:px-8 lg:px-10 text-center" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight font-light mb-2 text-black" style={{ fontWeight: 300 }}>
          Here's our Quality Guarantee
        </h2>
      </div>
      <div style={{ maxWidth: '100%', width: '100%', display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <MagicBento 
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={300}
          particleCount={12}
          glowColor="34, 197, 94"
        />
      </div>

      {/* Explore Services Button */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', position: 'relative', zIndex: 1 }}>
        <button
          style={{
            padding: '14px 32px',
            fontSize: '16px',
            fontWeight: '500',
            color: '#ffffff',
            background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.9), rgba(22, 163, 74, 0.9))',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(34, 197, 94, 0.2)',
            fontFamily: 'Inter, sans-serif',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(34, 197, 94, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(34, 197, 94, 0.2)';
          }}
          onClick={() => {
            // Add your navigation or action here
            console.log('Explore Services clicked');
          }}
        >
          Explore Services
        </button>
      </div>
    </section>

    {/* Heritage Journey Section */}
    <section className="py-24 bg-gradient-to-b from-background via-muted/20 to-background" style={{ position: 'relative', overflow: 'hidden' }}>
      <img 
        src="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png" 
        loading="lazy" 
        sizes="(max-width: 1361px) 100vw, 1361px" 
        srcSet="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-500.png 500w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-800.png 800w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-1080.png 1080w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png 1361w" 
        alt="" 
        className="background"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <TimelineDemo />
      </div>
      <div className="mt-16 flex justify-center" style={{ position: 'relative', zIndex: 1 }}>
        <button
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium h-11 rounded-md px-8 bg-emerald-700 hover:bg-emerald-800 text-white shadow-md hover:shadow-lg transition-all"
          onClick={() => {
            window.location.href = '/ceylon-tea';
          }}
        >
          Learn More About Ceylon Tea
        </button>
      </div>
    </section>

    {/* Journal/Insights Section */}
    <JournalSection />
    <Footer />
    </>
  );
}
