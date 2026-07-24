/* ==========================================================================
   REDSTART ACADEMY - INTERACTIVE FRONT-END LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar & Scroll Effects
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    // 3. Methodology Interactive Step Tabs (Image 2 Data & Switching)
    const stepsData = {
        1: {
            bigNum: "01",
            title: "Diagnóstico y Perfilamiento",
            desc: "Evaluamos tus habilidades actuales e intereses clave para asignarte a una ruta de aprendizaje personalizada que maximice tu potencial desde el primer día.",
            checklist: [
                "Test de habilidades digitales e intereses.",
                "Definición de metas académicas y profesionales.",
                "Asignación de grupo y mentores especializados."
            ],
            visualText: "Diagnóstico Inicial"
        },
        2: {
            bigNum: "02",
            title: "Bootcamp Práctico Intensivo",
            desc: "Sesiones dinámicas en vivo con expertos de la industria. Aprenderás haciendo, resolviendo ejercicios reales sin teoría obsoleta.",
            checklist: [
                "Clases 100% enfocadas en proyectos.",
                "Uso de herramientas de nivel profesional.",
                "Retroalimentación constante en tiempo real."
            ],
            visualText: "Práctica Guiada"
        },
        3: {
            bigNum: "03",
            title: "Mentoría Personalizada 1 a 1",
            desc: "Acceso directo a fundadores y desarrolladores senior que responderán tus dudas específicas y te acompañarán paso a paso.",
            checklist: [
                "Revisiones individuales de avances.",
                "Consejos de desarrollo profesional.",
                "Superación de bloqueos técnicos."
            ],
            visualText: "Mentores Senior"
        },
        4: {
            bigNum: "04",
            title: "Desarrollo de Proyecto Real",
            desc: "Crearás tu propia startup, aplicación web o campaña publicitaria desde cero para demostrar tus nuevas capacidades al mercado.",
            checklist: [
                "Aplicación de los 4 pilares de estudio.",
                "Validación con usuarios reales.",
                "Construcción de portafolio personal."
            ],
            visualText: "Producto Final"
        },
        5: {
            bigNum: "05",
            title: "Demo Day & Graduación",
            desc: "Presenta tu proyecto frente a una comunidad de inversionistas, empresas y emprendedores. ¡Haz oír tu voz y abre puertas laborales!",
            checklist: [
                "Pitch deck en vivo.",
                "Certificación oficial verificable.",
                "Acceso a la red de egresados REDSTART."
            ],
            visualText: "Lanzamiento 🚀"
        }
    };

    const stepTabs = document.querySelectorAll('.step-tab');
    const stepBigNum = document.getElementById('stepBigNum');
    const stepTitle = document.getElementById('stepTitle');
    const stepDesc = document.getElementById('stepDesc');
    const stepChecklist = document.getElementById('stepChecklist');
    const stepVisualText = document.getElementById('stepVisualText');

    stepTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const stepId = tab.getAttribute('data-step');
            const data = stepsData[stepId];

            if (data) {
                // Update tabs active state
                stepTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update display content with subtle transition
                stepBigNum.innerText = data.bigNum;
                stepTitle.innerText = data.title;
                stepDesc.innerText = data.desc;
                stepVisualText.innerText = data.visualText;

                // Update checklist
                stepChecklist.innerHTML = '';
                data.checklist.forEach(item => {
                    const li = document.createElement('li');
                    li.innerText = item;
                    stepChecklist.appendChild(li);
                });
            }
        });
    });

    // 4. FAQ Accordion Toggle
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

            // Toggle selected item
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });

    // 5. Animated Number Counters for Stats Section
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let count = 0;
            const speed = target / 40;

            const updateCount = () => {
                count += speed;
                if (count < target) {
                    stat.innerText = (target > 50 ? '+' : '') + Math.ceil(count) + (target === 94 || target === 98 ? '%' : '');
                    setTimeout(updateCount, 30);
                } else {
                    stat.innerText = (target > 50 ? '+' : '') + target + (target === 94 || target === 98 ? '%' : '');
                }
            };

            updateCount();
        });
    };

    // IntersectionObserver for Stats
    const statsSection = document.getElementById('impacto');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animatedStats) {
                animateStats();
                animatedStats = true;
            }
        }, { threshold: 0.4 });

        observer.observe(statsSection);
    }

    // 6. Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show success message
            formSuccess.classList.remove('hidden');
            contactForm.reset();

            setTimeout(() => {
                formSuccess.classList.add('hidden');
            }, 6000);
        });
    }

});