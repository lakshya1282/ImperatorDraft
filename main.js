document.addEventListener('DOMContentLoaded', () => {
    // GSAP Reveal Animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.5 }});

    // 1. Initial Bg subtle scale
    tl.from(".hero-bg", { scale: 1.1, duration: 3, ease: "sine.out" })
      
    // 2. Navbar fade in
      .from(".navbar", { y: -20, opacity: 0, duration: 1 }, "-=2.5")
      
    // 3. Eyebrow & Title staggered reveal
      .from(".eyebrow-container", { opacity: 0, x: -20 }, "-=2")
      .from(".hero-title", { opacity: 0, y: 30, duration: 2 }, "-=1.8")
      
    // 4. Description and Actions
      .from(".hero-description", { opacity: 0 }, "-=1.5")
      .from(".hero-actions", { opacity: 0, y: 20 }, "-=1.2")
      
    // 5. Features reveal
      .from(".hero-features li", { opacity: 0, x: 20, stagger: 0.1, duration: 1 }, "-=1");

    // Subtle Parallax Effect on Background
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        // Move the background slightly opposite to the mouse for depth
        gsap.to(".hero-bg", {
            x: mouseX * -30,
            y: mouseY * -30,
            duration: 1.5,
            ease: "power2.out"
        });
        
        // Subtle shift of content to enhance depth
        gsap.to(".hero-content", {
            x: mouseX * 10,
            y: mouseY * 10,
            duration: 1.5,
            ease: "power2.out"
        });
    });

    // Register ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
    
    // Masterclass Zoom-Pan Animation
    if (document.querySelector('.showcase-section') && typeof ScrollTrigger !== 'undefined') {
        const bowImg = document.querySelector('.showcase-bow-img');
        
        const showcaseTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".showcase-section",
                start: "top top",
                end: "+=5000", // Extra long scrub for luxurious pacing
                pin: true,
                scrub: 1
            }
        });

        // Initialize camera
        gsap.set(bowImg, { x: 0, y: 0, scale: 1 });

        // Step 1: Hold the master view, fade out title
        showcaseTl.to({}, { duration: 0.5 }) 
                  .to("#showcase-intro", { opacity: 0, x: -50, duration: 1 });

        // Coordinates mapping for the virtual camera (assuming scale: 2.2)
        // x represents the leftward shift to make room for text.
        // y represents the vertical pan to center the desired component.
        const focusPoints = [
            { id: '#showcase-nock',    yPan: "45vh",  xPan: "15vw" },  // Top tip (left leaning)
            { id: '#showcase-limbs',   yPan: "25vh",  xPan: "0vw" },   // Upper curve
            { id: '#showcase-rest',    yPan: "5vh",   xPan: "-25vw" }, // Bulges to the right
            { id: '#showcase-riser',   yPan: "-15vh", xPan: "-30vw" }, // Grip bulges furthest right
            { id: '#showcase-string',  yPan: "-45vh", xPan: "20vw" }   // String lives far to the left
        ];

        focusPoints.forEach((comp, index) => {
            const block = document.querySelector(comp.id);
            if (!block) return;
            const content = block.querySelector('.info-content');
            const svgLine = block.querySelector('.anim-line');

            // Set initial invisible states
            gsap.set(content, { opacity: 0, x: 30 });
            gsap.set(block, { y: 0 }); 
            // In CSS, strokeDashoffset is 150. We won't set it via GSAP to avoid conflict, we'll just animate it to 0.

            // The Camera Move & Text Reveal Sequence
            
            // Move camera to the coordinate. (If it's the first move, we also scale up).
            if (index === 0) {
                // Initial highly luxurious zoom in (2.5s)
                showcaseTl.to(bowImg, { scale: 2.2, x: comp.xPan, y: comp.yPan, ease: "sine.inOut", duration: 2.5 }, "sequence" + index);
            } else {
                // 1. Long, slow vertical and horizontal pan (2.4s)
                showcaseTl.to(bowImg, { y: comp.yPan, x: comp.xPan, ease: "sine.inOut", duration: 2.4 }, "sequence" + index);
                
                // 2. Float slowly OUT (1.2s instead of 0.8s) - using scale 1.6 for less snapping
                // We pan x slightly towards center (-8vw) for a wider view during the motion
                showcaseTl.to(bowImg, { scale: 1.6, ease: "sine.inOut", duration: 1.2 }, "sequence" + index);
                
                // 3. Float smoothly back IN (1.2s)
                showcaseTl.to(bowImg, { scale: 2.2, ease: "sine.inOut", duration: 1.2 }, "sequence" + index + "+=1.2");
            }

            // Draw the elegant SVG line
            // Wait until the zoom-in finishes (+2.4s from sequence start) before completing the draw
            showcaseTl.to(svgLine, { strokeDashoffset: 0, duration: 1.5, ease: "power1.out" }, "sequence" + index + "+=1.8")
            // Fade in text gently
            .to(content, { opacity: 1, x: 0, duration: 1.5, ease: "power1.out" }, "sequence" + index + "+=2.0")
            // Hold generously for the reader to absorb the cinematic shot
            .to({}, { duration: 2.0 });

            // If it's not the last item, graciously fade out before moving to the next
            if (index < focusPoints.length - 1) {
                showcaseTl
                    .to(content, { opacity: 0, x: -20, duration: 0.8 })
                    .to(svgLine, { strokeDashoffset: 150, duration: 0.5, ease: "none" }, "-=0.4");
            }
        });

        // The Grand Exit: Camera pans back out to show the full bow, text disappears
        showcaseTl.to(".showcase-info-block .info-content", { opacity: 0, duration: 1 }, "+=0.5")
                  .to(".showcase-info-block .anim-line", { strokeDashoffset: 150, duration: 1 }, "<")
                  // Pan the bow slightly to the left to make elegant room for the Outro text on the right
                  .to(bowImg, { scale: 1, x: "-15vw", y: "0vh", ease: "power2.inOut", duration: 2.5 }, "<")
                  
                  // Fade in the Outro text
                  .to("#showcase-outro", { opacity: 1, duration: 1.5, ease: "power2.out" }, "-=1.0")
                  
                  // Add a massive invisible 'hold' chunk to the timeline. 
                  // This ensures the user must scroll through a lot of space while the outro is pinned, 
                  // giving them plenty of time to read it before it un-pins and scrolls away!
                  .to({}, { duration: 5.0 });
    }

    // --- V3: Wood Heritage Monolithic Expansion Animation ---
    const monolithSection = document.querySelector('.monolith-section');
    const monolithPin = document.querySelector('.monolith-pin-wrapper');
    
    if (monolithSection && monolithPin) {
        
        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: monolithSection,
                start: "top top",
                end: "bottom bottom", // Ties the entire 400vh scroll height to this timeline
                pin: monolithPin,
                scrub: 1 // Smooth scrubbing
            }
        });

        // Phase 1: The Dramatic Expansion
        tl.to('.monolith-expander', {
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
            duration: 2,
            ease: "power2.inOut"
        })
        // Darken the overlay so text becomes readable
        .to('.monolith-overlay', {
            opacity: 1,
            duration: 2,
            ease: "power1.inOut"
        }, "<")
        // The text changes meaning!
        .to('.text-reveal-1', {
            opacity: 0,
            y: -20,
            duration: 1
        }, "-=1.5")
        // Fade out all the intro text
        .to('.monolith-intro-text', {
            opacity: 0,
            y: -50,
            duration: 1
        }, "-=0.5");

        // Phase 2: The Shift to Editorial Pillar Layout
        // The massive wood background shrinks entirely to the left to form an elegant framing
        // CSS initially applied transform: translate(-50%, -50%). We overwrite it here.
        tl.to('.monolith-expander', {
            left: "3vw", 
            xPercent: 0, // Reset the centering transform to 0
            yPercent: -50, // Keep Y centered
            width: "42vw",
            height: "100vh",
            borderRadius: "0px",
            duration: 2,
            ease: "power3.inOut"
        }, "-=0.2")

        // Turn off the dark overlay so the wood shines again on the left
        .to('.monolith-overlay', {
            opacity: 0,
            duration: 2,
            ease: "power2.inOut"
        }, "<")

        // Phase 3: The Refined Text Reveal
        // Fade in the container on the right
        .to('.monolith-text-right', {
            opacity: 1,
            duration: 0.5
        }, "-=1.0")
        // Stagger the fade up of the 3 elegant text modules
        .from('.feat-card', {
            y: 40,
            opacity: 0,
            stagger: 1.0,  // Sequential delay between each text block appearing
            duration: 1.5,
            ease: "power2.out"
        }, "-=0.5")

        // Hold the section on screen for an extra duration so the user can read the text
        .to({}, { duration: 3.0 });
        
        // Subtle background zoom to keep the wood "alive" during the entire sequence
        gsap.to('.monolith-bg-img', {
            scale: 1, // Scales from 1.1 down to 1.0 slowly
            duration: 10,
            ease: "none",
            scrollTrigger: {
                trigger: monolithSection,
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });
    }

    // ─────────────────────────────────────────────
    //  IMPERIAL CODEX — Chapter Scroll Animations
    // ─────────────────────────────────────────────
    const codexSection = document.querySelector('.codex-section');
    if (codexSection && typeof ScrollTrigger !== 'undefined') {

        const chapters   = gsap.utils.toArray('.codex-chapter');
        const dots       = gsap.utils.toArray('.codex-dot');
        const progressEl = document.querySelector('.codex-progress');
        const pinWrapper = document.querySelector('.codex-pin-wrapper');

        // Helper: animate a chapter IN
        function revealChapter(ch) {
            const curtain  = ch.querySelector('.codex-image-curtain');
            const vLine    = ch.querySelector('.codex-vertical-line');
            const textEls  = ch.querySelectorAll(
                '.codex-eyebrow, .codex-model-name, .codex-model-subtitle, .codex-model-desc, .codex-specs, .codex-cta'
            );
            const roman    = ch.querySelector('.codex-roman');

            ch.classList.add('is-active');

            const tl = gsap.timeline();

            // 1. Curtain drops — image undrapes from top → bottom
            tl.to(curtain, {
                clipPath: 'inset(0% 0 0 0)',
                duration: 1.1,
                ease: 'power3.inOut'
            })
            // 2. Gold vertical line draws in
            .to(vLine, {
                scaleY: 1,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.5')
            // 3. Roman numeral fades in from slightly left
            .from(roman, {
                opacity: 0,
                x: -30,
                duration: 1.2,
                ease: 'power2.out'
            }, '-=0.7')
            // 4. Text elements stagger in from right
            .to(textEls, {
                opacity: 1,
                x: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out'
            }, '-=0.8');

            return tl;
        }

        // Helper: animate a chapter OUT (upward exit)
        function hideChapter(ch) {
            const curtain = ch.querySelector('.codex-image-curtain');
            const vLine   = ch.querySelector('.codex-vertical-line');
            const textEls = ch.querySelectorAll(
                '.codex-eyebrow, .codex-model-name, .codex-model-subtitle, .codex-model-desc, .codex-specs, .codex-cta'
            );

            const tl = gsap.timeline({ onComplete: () => ch.classList.remove('is-active') });

            tl.to(textEls, {
                opacity: 0,
                x: -30,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.in'
            })
            .to(vLine, { scaleY: 0, opacity: 0, duration: 0.4 }, '<')
            // Curtain clips back UP
            .to(curtain, {
                clipPath: 'inset(0% 0 100% 0)',
                duration: 0.7,
                ease: 'power3.inOut'
            }, '-=0.2');

            return tl;
        }

        // Reset a chapter to its initial invisible state
        function resetChapter(ch) {
            const curtain = ch.querySelector('.codex-image-curtain');
            const vLine   = ch.querySelector('.codex-vertical-line');
            const textEls = ch.querySelectorAll(
                '.codex-eyebrow, .codex-model-name, .codex-model-subtitle, .codex-model-desc, .codex-specs, .codex-cta'
            );
            gsap.set(curtain,  { clipPath: 'inset(100% 0 0 0)' });
            gsap.set(vLine,    { scaleY: 0, opacity: 0 });
            gsap.set(textEls,  { opacity: 0, x: 40 });
            ch.classList.remove('is-active');
        }

        // Set all chapters to initial state
        chapters.forEach(ch => resetChapter(ch));

        // Per-chapter ScrollTriggers
        chapters.forEach((ch, i) => {
            // Each chapter occupies (1/3) of the 300vh pin wrapper
            const startPct = (i / 3) * 100;
            const endPct   = ((i + 1) / 3) * 100;

            ScrollTrigger.create({
                trigger: pinWrapper,
                start: `top+=${startPct}% top`,
                end:   `top+=${endPct}% top`,
                onEnter: () => {
                    // Update progress dots
                    dots.forEach((d, di) => d.classList.toggle('active', di === i));
                    revealChapter(ch);
                },
                onEnterBack: () => {
                    dots.forEach((d, di) => d.classList.toggle('active', di === i));
                    revealChapter(ch);
                },
                onLeave: () => {
                    if (i < chapters.length - 1) hideChapter(ch);
                },
                onLeaveBack: () => {
                    hideChapter(ch).then(() => resetChapter(ch));
                }
            });
        });

        // Show/hide the progress indicator when codex is in view
        ScrollTrigger.create({
            trigger: codexSection,
            start: 'top 80%',
            end:   'bottom 20%',
            onEnter:     () => progressEl.classList.add('visible'),
            onLeave:     () => progressEl.classList.remove('visible'),
            onEnterBack: () => progressEl.classList.add('visible'),
            onLeaveBack: () => progressEl.classList.remove('visible'),
        });
    }
});

