document.addEventListener('DOMContentLoaded', () => {
    const irisGate = document.getElementById('irisGate');
    const irisTrigger = document.getElementById('irisTrigger');
    const skipIrisBtn = document.getElementById('skipIrisBtn');
    const replayIrisBtn = document.getElementById('replayIrisBtn');
    let opened = false;

    function openBlueprint() {
        if (opened || !irisGate) return;
        opened = true;
        irisGate.classList.add('is-open');
        document.body.classList.remove('iris-locked');
    }

    if (irisTrigger) irisTrigger.addEventListener('click', openBlueprint);
    if (skipIrisBtn) skipIrisBtn.addEventListener('click', openBlueprint);
    if (replayIrisBtn) {
        replayIrisBtn.addEventListener('click', () => {
            opened = false;
            window.scrollTo({ top: 0, behavior: 'instant' });
            document.body.classList.add('iris-locked');
            irisGate.classList.remove('is-open');
        });
    }
    window.addEventListener('keydown', (e) => {
        if (!opened && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openBlueprint();
        }
    });

    // Scroll progress bar & active nav link
    const scrollRuleFill = document.getElementById('scrollRuleFill');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

    function onScroll() {
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollRuleFill) {
            scrollRuleFill.style.width = `${Math.min(100, Math.max(0, dh > 0 ? (window.scrollY / dh) * 100 : 0))}%`;
        }
        const marker = window.scrollY + window.innerHeight * 0.35;
        let currentId = 'about';
        for (const s of sections) {
            if (s.offsetTop <= marker) currentId = s.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'contact';
        }
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
        navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navMenu.classList.remove('open')));
    }

    // Email modal
    const openModalBtn = document.getElementById('openEmailModalBtn');
    const emailModal = document.getElementById('emailModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyFeedback = document.getElementById('copyFeedback');
    if (openModalBtn && emailModal) {
        openModalBtn.addEventListener('click', () => emailModal.classList.add('show'));
        if (closeModalBtn) closeModalBtn.addEventListener('click', () => emailModal.classList.remove('show'));
        window.addEventListener('click', (e) => { if (e.target === emailModal) emailModal.classList.remove('show'); });
        window.addEventListener('keydown', (e) => { if (e.key === 'Escape') emailModal.classList.remove('show'); });
        if (copyEmailBtn && copyFeedback) {
            copyEmailBtn.addEventListener('click', async () => {
                try { await navigator.clipboard.writeText('carles.comas@outlook.com'); } catch {}
                copyFeedback.style.opacity = '1';
                setTimeout(() => { copyFeedback.style.opacity = '0'; }, 2000);
            });
        }
    }
});
