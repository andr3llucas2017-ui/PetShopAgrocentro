// Contadores animados com subida limpa e progressiva
const counters = document.querySelectorAll('.counter');

const startCounter = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        
        // Ajusta a velocidade baseada no tamanho do número alvo
        const speed = target / 50; 

        const updateCounter = () => {
            if (count < target) {
                count += speed;
                if (count > target) count = target; 
                
                counter.innerText = Math.ceil(count);
                setTimeout(updateCounter, 25);
            } else {
                counter.innerText = target + "+";
            }
        };

        updateCounter();
    });
};

// Ativa a animação apenas quando a seção aparecer na tela
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startCounter();
            observer.disconnect(); 
        }
    }, { threshold: 0.2 });

    observer.observe(statsSection);
}

// Efeito dinâmico de sombra no menu superior ao rolar a página
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,.15)';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,.08)';
        }
    }
});


// --- LÓGICA DO CARROSSEL DE OFERTAS (INFINITO E DEVAGAR) ---
document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("carrosselTrack");
    if (!track) return;

    // Clona os itens originais para garantir transição infinita fluida e sem buracos na tela
    const items = Array.from(track.children);
    items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
    });

    let posX = 0;
    let isPaused = false;
    const speed = 0.6; // Velocidade bem suave e lenta para leitura perfeita

    const animateCarrossel = () => {
        if (!isPaused) {
            posX -= speed;
            
            // Quando a metade da lista (os originais) passar completamente, reseta para 0 de forma imperceptível
            const halfWidth = track.scrollWidth / 2;
            if (Math.abs(posX) >= halfWidth) {
                posX = 0;
            }
            
            track.style.transform = `translateX(${posX}px)`;
        }
        requestAnimationFrame(animateCarrossel);
    };

    // Eventos para Pausar / Continuar no Desktop (Mouse)
    track.addEventListener("mouseenter", () => isPaused = true);
    track.addEventListener("mouseleave", () => isPaused = false);

    // Eventos para Pausar / Continuar em Dispositivos Móveis (Toque/Touch)
    track.addEventListener("touchstart", () => isPaused = true, { passive: true });
    track.addEventListener("touchend", () => {
        // Um pequeno delay após soltar o dedo para dar tempo do cliente ver o anúncio fixado
        setTimeout(() => { isPaused = false; }, 800);
    }, { passive: true });

    // Inicia a animação contínua
    animateCarrossel();
});


// --- LÓGICA DO MENU HAMBÚRGUER MOBILE ---
document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("menuHamburger");
    const navMenu = document.getElementById("navMenu");

    if (hamburger && navMenu) {
        // Abre e fecha o menu ao clicar no botão hambúrguer
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Fecha o menu automaticamente ao clicar em qualquer link de seção
        const menuLinks = navMenu.querySelectorAll("a");
        menuLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
});