document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 1. Silicon Processor Core Ignition (PCB High-Voltage Surge)
    // =========================================================================
    const chipGate = document.getElementById('chipGate');
    const chipTrigger = document.getElementById('chipTrigger');
    const skipChipBtn = document.getElementById('skipChipBtn');
    const replayChipBtn = document.getElementById('replayChipBtn');
    let ignited = false;

    function energizeCore() {
        if (ignited || !chipGate) return;
        ignited = true;
        chipGate.classList.add('is-ignited');
        document.body.classList.remove('chip-locked');
        document.body.classList.add('core-online');
    }

    if (chipTrigger) chipTrigger.addEventListener('click', energizeCore);
    if (skipChipBtn) skipChipBtn.addEventListener('click', energizeCore);
    if (replayChipBtn) {
        replayChipBtn.addEventListener('click', () => {
            ignited = false;
            window.scrollTo({ top: 0, behavior: 'instant' });
            document.body.classList.remove('core-online');
            document.body.classList.add('chip-locked');
            chipGate.classList.remove('is-ignited');
        });
    }
    window.addEventListener('keydown', (e) => {
        if (!ignited && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            energizeCore();
        }
    });

    // =========================================================================
    // 2. Interactive Perimeter Threat-Deflection Radar around Portrait
    // =========================================================================
    const radarCanvas = document.getElementById('radarCanvas');
    const radarGimbal = document.getElementById('radarGimbal');
    const interceptCountEl = document.getElementById('interceptCount');
    let interceptedTotal = 0;

    if (radarCanvas) {
        const ctx = radarCanvas.getContext('2d');
        const size = radarCanvas.width;
        const center = size / 2;
        let sweepAngle = 0;

        const blips = [
            { angle: 0.8, dist: 128, neutralized: 0 },
            { angle: 2.5, dist: 136, neutralized: 0 },
            { angle: 4.4, dist: 124, neutralized: 0 },
        ];

        if (radarGimbal) {
            radarGimbal.addEventListener('click', (e) => {
                const rect = radarCanvas.getBoundingClientRect();
                const scale = size / rect.width;
                const x = (e.clientX - rect.left) * scale - center;
                const y = (e.clientY - rect.top) * scale - center;
                const dist = Math.max(106, Math.min(148, Math.hypot(x, y)));
                let angle = Math.atan2(y, x);
                if (angle < 0) angle += Math.PI * 2;
                blips.push({ angle, dist, neutralized: 0, userSpawned: true });
            });
        }

        function drawRadar() {
            ctx.clearRect(0, 0, size, size);

            // Outer ring tracks
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
            ctx.lineWidth = 1;
            [115, 138, 156].forEach((r) => {
                ctx.beginPath();
                ctx.arc(center, center, r, 0, Math.PI * 2);
                ctx.stroke();
            });

            // Rotating radar cone
            for (let i = 0; i < 24; i++) {
                const a1 = sweepAngle - i * 0.025;
                const a2 = a1 + 0.028;
                ctx.beginPath();
                ctx.moveTo(center, center);
                ctx.arc(center, center, 156, a1, a2);
                ctx.closePath();
                ctx.fillStyle = `rgba(56, 189, 248, ${((1 - i / 24) * 0.14).toFixed(3)})`;
                ctx.fill();
            }

            // Leading beam line
            ctx.beginPath();
            ctx.moveTo(center, center);
            ctx.lineTo(center + Math.cos(sweepAngle) * 156, center + Math.sin(sweepAngle) * 156);
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
            ctx.lineWidth = 1.8;
            ctx.stroke();

            // Update & render anomaly blips
            for (let i = blips.length - 1; i >= 0; i--) {
                const b = blips[i];
                const bx = center + Math.cos(b.angle) * b.dist;
                const by = center + Math.sin(b.angle) * b.dist;
                const diff = Math.abs(((sweepAngle - b.angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);

                if (diff < 0.09 && b.neutralized === 0) {
                    b.neutralized = 1;
                    interceptedTotal++;
                    if (interceptCountEl) {
                        interceptCountEl.textContent = `Threats intercepted: ${interceptedTotal} (click radar to spawn)`;
                    }
                }

                if (b.neutralized > 0) {
                    b.neutralized += 0.025;
                    ctx.beginPath();
                    ctx.arc(bx, by, 4 + b.neutralized * 8, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${Math.max(0, 1.3 - b.neutralized).toFixed(2)})`;
                    ctx.lineWidth = 1.6;
                    ctx.stroke();

                    ctx.fillStyle = '#10B981';
                    ctx.beginPath();
                    ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
                    ctx.fill();

                    if (b.neutralized > 1.5) {
                        if (b.userSpawned) {
                            blips.splice(i, 1);
                        } else {
                            b.neutralized = 0;
                            b.angle = (b.angle + 1.7) % (Math.PI * 2);
                        }
                    }
                } else {
                    ctx.fillStyle = '#FBBF24';
                    ctx.beginPath();
                    ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            sweepAngle = (sweepAngle + 0.022) % (Math.PI * 2);
            requestAnimationFrame(drawRadar);
        }
        drawRadar();
    }

    // =========================================================================
    // 3. Scroll-Wired Circuit Harness (#skills), Power Bus (#experience) &
    //    Scroll-Converging 7-Hexagon Honeycomb Cyber-Vault (#education)
    // =========================================================================
    const voltageBarFill = document.getElementById('voltageBarFill');
    const navLinks = document.querySelectorAll('.soc-nav-links a');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

    const circuitStage = document.getElementById('circuitStage');
    const liveTraces = document.querySelectorAll('.live-trace');
    const socketCards = document.querySelectorAll('.socket-card');
    const hubPowerPct = document.getElementById('hubPowerPct');

    socketCards.forEach((card) => {
        const trace = document.getElementById(card.dataset.trace || '');
        if (!trace) return;
        card.addEventListener('mouseenter', () => trace.classList.add('trace-boost'));
        card.addEventListener('mouseleave', () => trace.classList.remove('trace-boost'));
    });

    const powerBusTimeline = document.getElementById('powerBusTimeline');
    const busRailFill = document.getElementById('busRailFill');
    const busStations = document.querySelectorAll('.bus-station');

    const hexVaultStage = document.getElementById('hexVaultStage');
    const hexVaultStatus = document.getElementById('hexVaultStatus');
    const hexVaultPct = document.getElementById('hexVaultPct');
    const hexOffsets = {
        hexCenter: [0, 0, 45],
        hexTL: [-65, -55, -28],
        hexTR: [65, -55, 28],
        hexL: [-90, 0, -22],
        hexR: [90, 0, 22],
        hexBL: [-65, 55, 25],
        hexBR: [65, 55, -25],
    };

    // Hovering a certification card highlights its exact hexagon in the honeycomb
    document.querySelectorAll('.v-cert[data-hex]').forEach((card) => {
        const cell = document.querySelector(`.hex-cell[data-cert="${card.dataset.hex}"]`);
        if (!cell) return;
        card.addEventListener('mouseenter', () => cell.classList.add('hex-active'));
        card.addEventListener('mouseleave', () => cell.classList.remove('hex-active'));
    });

    function onScroll() {
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        if (voltageBarFill) {
            voltageBarFill.style.width = `${Math.min(100, Math.max(0, dh > 0 ? (window.scrollY / dh) * 100 : 0))}%`;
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

        // A. Technical Skills Circuit Trace Soldering (0% -> 100%)
        if (circuitStage) {
            const r = circuitStage.getBoundingClientRect();
            const vh = window.innerHeight;
            const t = Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (r.height * 0.65 + vh * 0.2)));
            const ease = 1 - Math.pow(1 - t, 2.5);
            const dashOffset = (1 - ease) * 100;

            liveTraces.forEach((tr) => {
                tr.style.strokeDashoffset = `${dashOffset.toFixed(1)}`;
            });

            const pct = Math.round(ease * 100);
            if (hubPowerPct) hubPowerPct.textContent = `${pct}%`;

            socketCards.forEach((card, idx) => {
                const spread = 1 - ease;
                const dirX = idx % 2 === 0 ? -24 : 24;
                const dirY = idx < 2 ? -18 : 18;
                card.style.transform = `translate(${dirX * spread}px, ${dirY * spread}px)`;
                card.classList.toggle('is-powered', ease > 0.72);
            });
        }

        // B. Work Experience Power Bus
        if (powerBusTimeline && busRailFill) {
            const r = powerBusTimeline.getBoundingClientRect();
            const trigger = window.innerHeight * 0.7;
            const ratio = Math.max(0, Math.min(1, (trigger - r.top) / r.height));
            busRailFill.style.height = `${ratio * 100}%`;
            busStations.forEach((st) => {
                const padY = st.getBoundingClientRect().top + 28;
                st.classList.toggle('energized', padY <= trigger);
            });
        }

        // C. 7-Cell Hexagonal Honeycomb Vault Convergence
        if (hexVaultStage) {
            const r = hexVaultStage.getBoundingClientRect();
            const vh = window.innerHeight;
            const t = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.55)));
            const ease = 1 - Math.pow(1 - t, 3);
            const spread = 1 - ease;

            Object.entries(hexOffsets).forEach(([id, [ox, oy, rot]]) => {
                const el = document.getElementById(id);
                if (!el) return;
                el.style.transform = `translate(${(ox * spread).toFixed(1)}px, ${(oy * spread).toFixed(1)}px) rotate(${(rot * spread).toFixed(1)}deg) scale(${(0.75 + 0.25 * ease).toFixed(3)})`;
                el.style.opacity = `${(0.3 + 0.7 * ease).toFixed(2)}`;
            });

            const pct = Math.round(ease * 100);
            if (hexVaultPct) hexVaultPct.textContent = `${pct}%`;
            if (hexVaultStatus) {
                hexVaultStatus.textContent = pct >= 96 ? 'CREDENTIAL VAULT LOCKED' : 'CONVERGING CREDENTIAL CELLS';
                hexVaultStatus.style.color = pct >= 96 ? '#10B981' : '';
            }
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    // =========================================================================
    // 4. Mobile Nav & Email Modal
    // =========================================================================
    const socMobileBtn = document.getElementById('socMobileBtn');
    const socNavLinks = document.getElementById('socNavLinks');
    if (socMobileBtn && socNavLinks) {
        socMobileBtn.addEventListener('click', () => socNavLinks.classList.toggle('open'));
        socNavLinks.querySelectorAll('a').forEach((a) =>
            a.addEventListener('click', () => socNavLinks.classList.remove('open'))
        );
    }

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
