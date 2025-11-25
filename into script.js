const weddingDate = new Date("November 27, 2025 15:30:00").getTime();

        const countdownTimer = setInterval(() => {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Check if elements exist before updating (using class selectors now)
            const clock = document.getElementById("reminder-clock");
            if (clock) {
                clock.querySelector(".days").innerText = days;
                clock.querySelector(".hours").innerText = hours;
                clock.querySelector(".minutes").innerText = minutes;
                clock.querySelector(".seconds").innerText = seconds;
            }

            if (distance < 0) {
                clearInterval(countdownTimer);
                if (clock) {
                     clock.innerHTML = "<h2 class='serif text-4xl text-[#C5A059]'>Happily Ever After</h2>";
                }
            }
        }, 1000);


        // 1. Loader Animation
        window.addEventListener("load", () => {
            const tl = gsap.timeline();

            tl.to("#loader-text", {
                opacity: 1,
                duration: 1,
                y: 0,
                ease: "power2.out"
            })
            .to("#loader-text", {
                opacity: 0,
                delay: 0.5,
                duration: 0.5
            })
            .to("#loader", {
                y: "-100%",
                duration: 1.2,
                ease: "power4.inOut"
            })
            .from(".hero-anim", {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: "power3.out"
            }, "-=0.8");
        });

        
        // Add hover effect to triggers
        triggers.forEach(trigger => {
            trigger.addEventListener("mouseenter", () => {
                document.body.classList.add("hovering");
            });
            trigger.addEventListener("mouseleave", () => {
                document.body.classList.remove("hovering");
            });
        });

        // 3. Scroll Animations (GSAP ScrollTrigger)
        gsap.registerPlugin(ScrollTrigger);

        // Parallax for Hero Image
        gsap.to("#hero-img", {
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            y: 200 // Moves image down slowly as you scroll
        });

        // Image Reveal in 'Story' section
        gsap.to(".image-reveal", {
            scrollTrigger: {
                trigger: ".image-wrapper",
                start: "top 80%",
                end: "bottom 60%",
                scrub: 1
            },
            clipPath: "inset(0 0% 0 0)",
            duration: 1
        });

        // Text Fade Up
        gsap.from("#intro-text", {
            scrollTrigger: {
                trigger: "#intro-text",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });

        // Quote Animation
        gsap.from(".quote-anim", {
            scrollTrigger: {
                trigger: ".quote-anim",
                start: "top 90%",
            },
            y: 30,
            opacity: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: "power2.out"
        });

        // Timeline Items
        gsap.utils.toArray('.event-item').forEach(item => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            });
        });
