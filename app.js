document.addEventListener('DOMContentLoaded', () => {
    // 1. Entry Signal Waveform + Horizontal Shutter Split
    const signalGate = document.getElementById('signalGate');
    const signalTrigger = document.getElementById('signalTrigger');
    const skipSignalBtn = document.getElementById('skipSignalBtn');
    const replaySignalBtn = document.getElementById('replaySignalBtn');
    const entryWaveCanvas = document.getElementById('entryWaveCanvas');
    let gateOpen = false;
    let entryPhase = 0;

    if (entryWaveCanvas) {
        const ctx = entryWaveCanvas.getContext('2d');
        function drawEntryWave() {
            if (!gateOpen) {
                const w = entryWaveCanvas.width;
                const h = entryWaveCanvas.height;
                ctx.clearRect(0, 0, w, h);
                ctx.beginPath();
                for (let x = 0; x <= w; x += 2) {
                    const env = Math.sin((x / w) * Math.PI);
                    const y = h / 2 + Math.sin(x * 0.055 + entryPhase) * 28 * env + Math.sin(x * 0.14 - entryPhase * 1.6) * 10 * env;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = '#10D48E';
                ctx.lineWidth = 2.2;
                ctx.shadowColor = '#10D48E';
                ctx.shadowBlur = 12;
                ctx.stroke();
                entryPhase += 0.06;
            }
            requestAnimationFrame(drawEntryWave);
        }
        drawEntryWave();
    }

    function openDossier() {
        if (gateOpen || !signalGate) return;
        gateOpen = true;
        signalGate.classList.add('is-open');
        document.body.classList.remove('shutter-locked');
    }

    if (signalTrigger) signalTrigger.addEventListener('click', openDossier);
    if (skipSignalBtn) skipSignalBtn.addEventListener('click', openDossier);
    if (replaySignalBtn) {
        replaySignalBtn.addEventListener('click', () => {
            gateOpen = false;
            window.scrollTo({ top: 0, behavior: 'instant' });
            document.body.classList.add('shutter-locked');
            signalGate.classList.remove('is-open');
        });
    }
    window.addEventListener('keydown', (e) => {
        if (!gateOpen && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openDossier();
        }
    });

    // 2. Live Scroll-Reactive Oscilloscope in Left Rail + Active Section Sync
    const scrollWaveCanvas = document.getElementById('scrollWaveCanvas');
    const scopeSectionName = document.getElementById('scopeSectionName');
    const scopeScrollPct = document.getElementById('scopeScrollPct');
    const railLinks = document.querySelectorAll('.rail-link');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));
    const sectionTitles = {
        about: 'Overview',
        skills: 'Technical Skills',
        experience: 'Work Experience',
        projects: 'Personal Projects',
        education: 'Credentials',
        contact: 'Contact',
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scopePhase = 0;

    if (scrollWaveCanvas) {
        const ctx = scrollWaveCanvas.getContext('2d');
        function drawScope() {
            const w = scrollWaveCanvas.width;
            const h = scrollWaveCanvas.height;
            ctx.clearRect(0, 0, w, h);
            scrollVelocity *= 0.9;
            const amp = Math.min(20, 6 + scrollVelocity * 0.45);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const env = Math.sin((x / w) * Math.PI);
                const y = h / 2 + Math.sin(x * 0.07 + scopePhase) * amp * env;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = '#10D48E';
            ctx.lineWidth = 1.8;
            ctx.stroke();
            scopePhase += 0.045 + Math.min(0.18, scrollVelocity * 0.004);
            requestAnimationFrame(drawScope);
        }
        drawScope();
    }

    function onScroll() {
        const delta = Math.abs(window.scrollY - lastScrollY);
        scrollVelocity = Math.min(60, scrollVelocity + delta * 0.35);
        lastScrollY = window.scrollY;

        const dh = document.documentElement.scrollHeight - window.innerHeight;
        const pct = dh > 0 ? Math.round((window.scrollY / dh) * 100) : 0;
        if (scopeScrollPct) scopeScrollPct.textContent = `${Math.min(100, Math.max(0, pct))}%`;

        const marker = window.scrollY + window.innerHeight * 0.32;
        let currentId = 'about';
        for (const s of sections) {
            if (s.offsetTop <= marker) currentId = s.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'contact';
        }
        if (scopeSectionName) scopeSectionName.textContent = sectionTitles[currentId] || 'Overview';
        railLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === currentId));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 3. Mobile Nav Drawer
    const mobileNavBtn = document.getElementById('mobileNavBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    if (mobileNavBtn && mobileNavDrawer) {
        mobileNavBtn.addEventListener('click', () => {
            const open = mobileNavDrawer.classList.toggle('open');
            mobileNavBtn.setAttribute('aria-expanded', String(open));
            mobileNavDrawer.setAttribute('aria-hidden', String(!open));
        });
        mobileNavDrawer.querySelectorAll('a').forEach((a) =>
            a.addEventListener('click', () => {
                mobileNavDrawer.classList.remove('open');
                mobileNavBtn.setAttribute('aria-expanded', 'false');
            })
        );
    }

    // 4. Email Modal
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
