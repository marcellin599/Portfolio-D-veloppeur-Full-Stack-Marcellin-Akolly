// Navigation et animations améliorées
document.addEventListener('DOMContentLoaded', function() {
    // Navigation mobile
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Fermer le menu mobile en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Changement de langue
    const langFr = document.getElementById('lang-fr');
    const langEn = document.getElementById('lang-en');
    
    function setLanguage(lang) {
        // Mettre à jour les boutons de langue
        if (lang === 'fr') {
            langFr.classList.add('active');
            langEn.classList.remove('active');
            document.documentElement.lang = 'fr';
        } else {
            langEn.classList.add('active');
            langFr.classList.remove('active');
            document.documentElement.lang = 'en';
        }
        
        // Mettre à jour tous les éléments avec des attributs data-fr et data-en
        document.querySelectorAll('[data-fr]').forEach(element => {
            if (lang === 'fr') {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = element.getAttribute('data-fr');
                } else {
                    element.textContent = element.getAttribute('data-fr');
                }
            } else {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = element.getAttribute('data-en');
                } else {
                    element.textContent = element.getAttribute('data-en');
                }
            }
        });
        
        // Sauvegarder la préférence de langue
        localStorage.setItem('preferred-language', lang);
    }
    
    langFr.addEventListener('click', () => setLanguage('fr'));
    langEn.addEventListener('click', () => setLanguage('en'));
    
    // Charger la langue sauvegardée ou utiliser le français par défaut
    const savedLanguage = localStorage.getItem('preferred-language') || 'fr';
    setLanguage(savedLanguage);
    
    // Animation des barres de compétences
    function animateSkills() {
        const skillProgresses = document.querySelectorAll('.skill-progress');
        
        skillProgresses.forEach(progress => {
            const level = progress.getAttribute('data-level');
            progress.style.width = level + '%';
            
            // Ajouter le niveau au nom de la compétence
            const skillName = progress.closest('.skill-item').querySelector('.skill-name');
            skillName.setAttribute('data-level', level + '%');
        });
    }
    
    // Observer pour l'animation des compétences
    const skillsSection = document.querySelector('.skills');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
    
    // Animation au scroll
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observer les éléments à animer
    document.querySelectorAll('.skill-category, .project-card, .info-item, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animateOnScroll.observe(el);
    });
    
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animation de succès
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Message envoyé !';
            submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                contactForm.reset();
                
                // Réinitialiser les labels
                contactForm.querySelectorAll('.form-group').forEach(group => {
                    const input = group.querySelector('input, textarea');
                    const label = group.querySelector('label');
                    if (input.value === '') {
                        label.style.top = '1.2rem';
                        label.style.fontSize = '1rem';
                        label.style.color = 'var(--text-light)';
                        label.style.fontWeight = 'normal';
                    }
                });
            }, 3000);
        });
    }
    
    // Amélioration des inputs du formulaire
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        input.addEventListener('blur', function() {
            const label = this.parentElement.querySelector('label');
            if (this.value !== '') {
                label.style.top = '-0.8rem';
                label.style.fontSize = '0.85rem';
                label.style.color = 'var(--primary-color)';
                label.style.fontWeight = '600';
            }
        });
    });
    
    // Effet de scintillement aléatoire sur les éléments
    function addSparkleEffect() {
        const elements = document.querySelectorAll('.skill-category, .project-card, .info-item');
        elements.forEach(el => {
            setInterval(() => {
                if (isElementInViewport(el)) {
                    el.style.boxShadow = '0 20px 40px rgba(158, 217, 245, 0.3)';
                    setTimeout(() => {
                        el.style.boxShadow = 'var(--shadow)';
                    }, 1000);
                }
            }, Math.random() * 10000 + 5000);
        });
    }
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    addSparkleEffect();
    
    // Console log de bienvenue
    console.log('%c👋 Bienvenue sur le portfolio de Marcellin Akolly!', 'color: #9ED9F5; font-size: 16px; font-weight: bold;');
    console.log('%c💼 Développeur passionné par l\'innovation technologique', 'color: #7BC4E3; font-size: 14px;');
});