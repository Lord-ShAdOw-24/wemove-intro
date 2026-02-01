    // 1. Gestion des Gouttes (2 par seconde)
    function createRaindrop() {
        const drop = document.createElement('div');
        drop.className = 'drop';
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.top = '-20px';
        drop.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(drop);
        setTimeout(() => drop.remove(), 5000);
    }
    setInterval(createRaindrop, 500);

    // 2. Effet Ripple (Ondulation)
    document.addEventListener('mousedown', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        const size = 50;
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - size/2) + 'px';
        ripple.style.top = (e.clientY - size/2) + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);
    });

    // 3. Animation WEMOVE dispersée
    const word = "WEMOVE";
    const container = document.getElementById('word-container');
    const colors = ['#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

    function animateWEMOVE() {
        container.innerHTML = '';
        const letters = word.split('');
        
        letters.forEach((l, i) => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.innerText = l;
            span.style.color = colors[i % colors.length];
            span.style.left = (i * 50 - 150) + 'px';
            container.appendChild(span);

            // Séquence d'animation
            setTimeout(() => {
                span.style.transition = 'all 1s ease';
                span.style.opacity = '1';
                span.style.transform = 'translateY(-20px)'; // Lévitation
                
                // Dispersion après 2 secondes
                setTimeout(() => {
                    const randomX = (Math.random() - 0.5) * 1000;
                    const randomY = (Math.random() - 0.5) * 1000;
                    span.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomX/2}deg)`;
                    span.style.opacity = '0';
                }, 2000);
            }, i * 300);
        });
    }
    setInterval(animateWEMOVE, 6000);
    animateWEMOVE();

    // 4. Traduction Réelle
    const translations = {
        fr: { "badge": "L'Afrique Numérique est en marche", "btn-project": "Discuter du projet 🚀", "hero-sub": "Nous créons des infrastructures digitales haute performance." },
        en: { "badge": "Digital Africa is on the move", "btn-project": "Discuss project 🚀", "hero-sub": "We create high-performance digital infrastructures." }
    };

    function translatePage(lang) {
        document.getElementById('lang-btn').innerText = lang.toUpperCase();
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            el.innerText = translations[lang][key];
        });
    }

    function setFlag(code) {
        document.getElementById('flag-btn').src = `https://flagcdn.com/w40/${code}.png`;
    }

    // 5. Menu Hamburger
    const menu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger');
    const closeMenu = document.getElementById('close-menu');

    function toggleMenu() {
        const isOpen = menu.style.transform === 'translateX(0%)';
        menu.style.transform = isOpen ? 'translateX(100%)' : 'translateX(0%)';
    }
    hamburger.onclick = toggleMenu;
    closeMenu.onclick = toggleMenu;

    // handle les buttons

    const phoneNumber = "237689200244";
    const email = "hello@wemove.tech";

    function openContactChoice() {
        document.getElementById("contact-choice").classList.remove("hidden");
        document.getElementById("contact-choice").classList.add("flex");
    }

    function closeContactChoice() {
        document.getElementById("contact-choice").classList.add("hidden");
        document.getElementById("contact-choice").classList.remove("flex");
    }

    function contactWhatsApp() {
        const message = encodeURIComponent(
            "Bonjour. Je viens du site WEMOVE et je souhaite discuter d’un projet..."
        );
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
        closeContactChoice();
    }

    function contactMail() {
        const subject = encodeURIComponent("Discussion de projet – WEMOVE");
        const body = encodeURIComponent(
            "Bonjour,\n\nJe viens du site WEMOVE et je souhaite discuter d’un projet.\n\nMerci."
        );
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        closeContactChoice();
    }

    // pour le footer
    function updateCurrentYear() {
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

    document.addEventListener("DOMContentLoaded", updateCurrentYear);
