


// Show loader only once per browser tab session. Subsequent refreshes or
// navigations back to the page won't show the loader again.
const LOADER_KEY = 'loaderShown';

function hideLoader(loader) {
    if (!loader) return;
    loader.classList.add('loader-hidden');
    // remove from flow after transition to avoid tab stops
    setTimeout(() => loader.style.display = 'none', 900);
}

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');

    // If loader was already shown in this session, hide immediately.
    if (sessionStorage.getItem(LOADER_KEY) === 'true') {
        hideLoader(loader);
        return;
    }

    // First load in this session: show loader then hide after delay.
    setTimeout(() => {
        hideLoader(loader);
        try { sessionStorage.setItem(LOADER_KEY, 'true'); } catch (e) {}
    }, 2500);
});

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.getElementById('primary-nav');

    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    initCounters();
});

function animateCounter(counter) {
    const target = Number(counter.getAttribute('data-target')) || 0;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    let current = 0;

    const timer = setInterval(() => {
        current += Math.max(Math.ceil(target / (duration / stepTime)), 1);
        if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
        } else {
            counter.textContent = current;
        }
    }, stepTime);
}

function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.4 });

    counters.forEach(counter => observer.observe(counter));
}

const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});