/* ==========================================================================
   JAVASCRIPT CONTROLLER: JP FRETES E MUDANÇAS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Header Sticky Class on Scroll ---
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // --- 2. Mobile Menu Toggle Drawer ---
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    const toggleMenu = () => {
        mobileMenuToggle.classList.toggle("active");
        mainNav.classList.toggle("active");
        document.body.classList.toggle("overflow-hidden"); // Stop scrolling behind menu
    };

    mobileMenuToggle.addEventListener("click", toggleMenu);

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (mainNav.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    // --- 3. Active Link Highlight on Scroll ---
    const sections = document.querySelectorAll("section");
    
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // --- 4. Scroll Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 5. Stats Counter Animation ---
    const statsSection = document.querySelector(".about-stats");
    const statNumbers = document.querySelectorAll(".stat-num");
    let animated = false;

    const animateStats = () => {
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute("data-target"), 10);
            const duration = 1500; // 1.5 seconds
            const speed = target / (duration / 16); // ~60fps
            
            let current = 0;
            const updateCount = () => {
                current += speed;
                if (current < target) {
                    num.innerText = Math.floor(current);
                    requestAnimationFrame(updateCount);
                } else {
                    num.innerText = target;
                }
            };
            updateCount();
        });
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateStats();
                    animated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        statsObserver.observe(statsSection);
    }

    // --- 6. Form Submission: Generate WhatsApp Message ---
    const budgetForm = document.getElementById("budget-form");

    if (budgetForm) {
        budgetForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Retrieve form values
            const name = document.getElementById("user-name").value.trim();
            const service = document.getElementById("service-type").value;
            const phone = document.getElementById("user-phone").value.trim();
            const origin = document.getElementById("origin-city").value.trim();
            const destination = document.getElementById("destination-city").value.trim();
            const details = document.getElementById("msg-details").value.trim();

            // Format WhatsApp Message
            let message = `Olá, gostaria de solicitar um orçamento:\n\n`;
            message += `👤 *Nome:* ${name}\n`;
            message += `🛠️ *Serviço:* ${service}\n`;
            message += `📞 *Telefone:* ${phone}\n`;
            message += `📍 *Origem:* ${origin}\n`;
            message += `🏁 *Destino:* ${destination}\n`;
            
            if (details !== "") {
                message += `📝 *Detalhes:* ${details}\n`;
            }

            // WhatsApp number for JP Fretes: 55 32 99803-1207
            const whatsappNumber = "5532998031207";
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, "_blank");
        });
    }
});
