document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 0. Interactive Aegis Shield Entry Gate + Slow-Mo Supernova Explosion (V3)
    // =========================================================================
    const aegisGate = document.getElementById('aegisGate');
    const shieldTrigger = document.getElementById('shieldTrigger');
    const skipGateBtn = document.getElementById('skipGateBtn');
    const replayShieldBtn = document.getElementById('replayShieldBtn');
    const entryShieldStage = document.getElementById('entryShieldStage');
    const burstCanvas = document.getElementById('aegisBurstCanvas');
    let gateDismissed = false;

    if (aegisGate && entryShieldStage) {
        aegisGate.addEventListener('mousemove', (e) => {
            if (gateDismissed) return;
            const rect = entryShieldStage.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (window.innerWidth * 0.4);
            const dy = (e.clientY - cy) / (window.innerHeight * 0.4);
            const svg = entryShieldStage.querySelector('.entry-shield-svg');
            if (svg) {
                svg.style.transform = `rotateY(${dx * 16}deg) rotateX(${-dy * 16}deg)`;
            }
        });
    }

    function triggerShieldExplosion(originX, originY) {
        if (!burstCanvas) return;
        const ctx = burstCanvas.getContext('2d');
        const w = (burstCanvas.width = window.innerWidth);
        const h = (burstCanvas.height = window.innerHeight);

        const particles = Array.from({ length: 165 }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1.8 + Math.random() * 11.5;
            const kind = Math.random();
            return {
                x: originX,
                y: originY,
                px: originX,
                py: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: kind > 0.52 ? 4 + Math.random() * 8 : 1.4 + Math.random() * 2.6,
                rot: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.14,
                alpha: 1,
                decay: 0.0068 + Math.random() * 0.0075,
                isShard: kind > 0.52,
                color: kind > 0.86 ? '#E0F7FF' : kind > 0.62 ? '#22F3A8' : kind > 0.3 ? '#38BDF8' : '#00B4D8',
            };
        });

        const rings = [
            { r: 16, alpha: 0.92, speed: 12.5, drag: 0.978, width: 3.2, color: '224, 247, 255' },
            { r: 12, alpha: 0.72, speed: 8.8, drag: 0.982, width: 2.1, color: '34, 243, 168' },
            { r: 6, alpha: 0.52, speed: 5.4, drag: 0.986, width: 1.5, color: '56, 189, 248' },
        ];

        function animateBurst() {
            ctx.clearRect(0, 0, w, h);
            let alive = false;

            for (const ring of rings) {
                if (ring.alpha > 0.008) {
                    alive = true;
                    ring.r += ring.speed;
                    ring.speed *= ring.drag;
                    ring.alpha *= 0.962;
                    ctx.beginPath();
                    ctx.arc(originX, originY, ring.r, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${ring.color}, ${ring.alpha.toFixed(3)})`;
                    ctx.lineWidth = ring.width;
                    ctx.stroke();
                }
            }

            for (const p of particles) {
                if (p.alpha <= 0.008) continue;
                alive = true;
                p.px = p.x;
                p.py = p.y;
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= 0.978;
                p.vy *= 0.978;
                p.rot += p.vRot;
                p.alpha -= p.decay;

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.strokeStyle = p.color;
                ctx.lineWidth = p.isShard ? 1.4 : 1;
                ctx.beginPath();
                ctx.moveTo(p.px, p.py);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();

                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 12;

                if (p.isShard) {
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size);
                    ctx.lineTo(p.size * 0.72, p.size * 0.65);
                    ctx.lineTo(-p.size * 0.72, p.size * 0.45);
                    ctx.closePath();
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }

            if (alive) {
                window.requestAnimationFrame(animateBurst);
            } else {
                ctx.clearRect(0, 0, w, h);
            }
        }

        animateBurst();
    }

    function openPortfolio(withExplosion = true) {
        if (gateDismissed || !aegisGate) return;
        gateDismissed = true;

        if (!withExplosion) {
            aegisGate.classList.add('is-shattering');
            document.body.classList.remove('gate-locked');
            document.body.classList.add('site-entered');
            return;
        }

        aegisGate.classList.add('is-charging');

        setTimeout(() => {
            aegisGate.classList.remove('is-charging');
            if (entryShieldStage) {
                const rect = entryShieldStage.getBoundingClientRect();
                triggerShieldExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
            aegisGate.classList.add('is-shattering');
            document.body.classList.remove('gate-locked');
            document.body.classList.add('site-entered');
        }, 240);
    }

    function replayGate() {
        if (!aegisGate) return;
        gateDismissed = false;
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.body.classList.remove('site-entered');
        document.body.classList.add('gate-locked');
        aegisGate.classList.remove('is-charging', 'is-shattering');
    }

    if (shieldTrigger) shieldTrigger.addEventListener('click', () => openPortfolio(true));
    if (skipGateBtn) skipGateBtn.addEventListener('click', () => openPortfolio(false));
    if (replayShieldBtn) replayShieldBtn.addEventListener('click', replayGate);

    window.addEventListener('keydown', (e) => {
        if (!gateDismissed && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openPortfolio(true);
        }
    });

    // =========================================================================
    // 1. Under-Portrait 360° Threat-Deflection Radar with Random Anomaly Spawner
    // =========================================================================
    const radarCanvas = document.getElementById('radarCanvas');
    const radarGimbal = document.getElementById('radarGimbal');
    const interceptCountEl = document.getElementById('interceptCount');
    let interceptedTotal = 0;

    if (radarCanvas) {
        const ctx = radarCanvas.getContext('2d');
        const size = radarCanvas.width; // 360
        const center = size / 2;        // 180
        // Portrait frame covers ~109px radius in 360x360 canvas space;
        // annular mask clips r < 109 so beam originates at center, passes UNDER portrait,
        // and only renders across the 3 outer circumference rings!
        const innerMaskRadius = 109;
        const ringRadii = [126, 148, 170];
        const outerSweepRadius = 172;
        let sweepAngle = 0;
        let pulseTick = 0;

        const blips = [];

        function spawnRandomBlip(customAngle = null, customDist = null) {
            if (blips.length >= 7 && customAngle === null) return;
            // Pick an angle well ahead of the current sweep beam so it visibly pulses before intercept
            const randomOffset = 0.85 + Math.random() * 4.7;
            const angle = customAngle !== null ? customAngle : (sweepAngle + randomOffset) % (Math.PI * 2);
            const baseRing = ringRadii[Math.floor(Math.random() * ringRadii.length)];
            const jitter = (Math.random() - 0.5) * 12;
            const dist = customDist !== null ? customDist : Math.max(118, Math.min(171, baseRing + jitter));

            blips.push({
                angle,
                dist,
                drift: (Math.random() - 0.5) * 0.0032,
                radius: 2.8 + Math.random() * 1.5,
                phase: Math.random() * Math.PI * 2,
                spawnAlpha: 0.15,
                neutralized: 0,
            });
        }

        // Seed 2 initial random threats at non-uniform positions
        spawnRandomBlip();
        spawnRandomBlip();

        // Irregular stochastic threat generator (variable timing + occasional 2-blip burst)
        function scheduleNextThreat() {
            const nextDelay = 700 + Math.random() * 2100;
            setTimeout(() => {
                if (!document.hidden) {
                    spawnRandomBlip();
                    if (Math.random() < 0.28) {
                        setTimeout(() => spawnRandomBlip(), 180 + Math.random() * 340);
                    }
                }
                scheduleNextThreat();
            }, nextDelay);
        }
        scheduleNextThreat();

        if (radarGimbal) {
            radarGimbal.addEventListener('click', (e) => {
                const rect = radarCanvas.getBoundingClientRect();
                const scale = size / rect.width;
                const x = (e.clientX - rect.left) * scale - center;
                const y = (e.clientY - rect.top) * scale - center;
                const rawDist = Math.hypot(x, y);
                const dist = Math.max(118, Math.min(171, rawDist < 115 ? ringRadii[1] : rawDist));
                let angle = Math.atan2(y, x);
                if (angle < 0) angle += Math.PI * 2;
                spawnRandomBlip(angle, dist);
            });
        }

        function drawRadar() {
            ctx.clearRect(0, 0, size, size);
            pulseTick += 0.07;

            ctx.save();
            // Even-odd annular clip: hides everything inside the circular portrait (r < innerMaskRadius)
            ctx.beginPath();
            ctx.arc(center, center, 179, 0, Math.PI * 2, false);
            ctx.arc(center, center, innerMaskRadius, 0, Math.PI * 2, true);
            ctx.clip('evenodd');

            // 3 Outer Circumference Lines
            ringRadii.forEach((r, idx) => {
                ctx.beginPath();
                ctx.arc(center, center, r, 0, Math.PI * 2);
                ctx.strokeStyle = idx === 1 ? 'rgba(34, 243, 168, 0.24)' : 'rgba(56, 189, 248, 0.22)';
                ctx.lineWidth = 1.1;
                ctx.stroke();
            });

            // Subtle cardinal crosshair ticks on the outer ring
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
            ctx.lineWidth = 1.2;
            for (let k = 0; k < 4; k++) {
                const a = (k * Math.PI) / 2;
                ctx.beginPath();
                ctx.moveTo(center + Math.cos(a) * 114, center + Math.sin(a) * 114);
                ctx.lineTo(center + Math.cos(a) * 174, center + Math.sin(a) * 174);
                ctx.stroke();
            }

            // Rotating radar sweep trail (emanates from center, clipped cleanly under portrait)
            for (let i = 0; i < 28; i++) {
                const a1 = sweepAngle - i * 0.024;
                const a2 = a1 + 0.027;
                ctx.beginPath();
                ctx.moveTo(center, center);
                ctx.arc(center, center, outerSweepRadius, a1, a2);
                ctx.closePath();
                const fade = (1 - i / 28) * 0.17;
                ctx.fillStyle = i < 6
                    ? `rgba(34, 243, 168, ${fade.toFixed(3)})`
                    : `rgba(56, 189, 248, ${(fade * 0.85).toFixed(3)})`;
                ctx.fill();
            }

            // Leading beam line (emanates from center, visible only outside portrait across the 3 rings)
            ctx.beginPath();
            ctx.moveTo(center, center);
            ctx.lineTo(
                center + Math.cos(sweepAngle) * outerSweepRadius,
                center + Math.sin(sweepAngle) * outerSweepRadius
            );
            ctx.strokeStyle = '#22F3A8';
            ctx.lineWidth = 2;
            ctx.shadowColor = '#22F3A8';
            ctx.shadowBlur = 8;
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Update & render random threat blips
            for (let i = blips.length - 1; i >= 0; i--) {
                const b = blips[i];
                if (b.neutralized === 0) {
                    b.angle = (b.angle + b.drift + Math.PI * 2) % (Math.PI * 2);
                    b.spawnAlpha = Math.min(1, b.spawnAlpha + 0.05);
                }

                const bx = center + Math.cos(b.angle) * b.dist;
                const by = center + Math.sin(b.angle) * b.dist;
                const diff = Math.abs(((sweepAngle - b.angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);

                if (diff < 0.085 && b.neutralized === 0 && b.spawnAlpha > 0.45) {
                    b.neutralized = 1;
                    interceptedTotal++;
                    if (interceptCountEl) {
                        interceptCountEl.textContent = `Threats intercepted: ${interceptedTotal} · Click rings to test`;
                    }
                }

                if (b.neutralized > 0) {
                    b.neutralized += 0.028;
                    const alpha = Math.max(0, 1.35 - b.neutralized);
                    ctx.beginPath();
                    ctx.arc(bx, by, 4 + b.neutralized * 9, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(34, 243, 168, ${alpha.toFixed(2)})`;
                    ctx.lineWidth = 1.7;
                    ctx.stroke();

                    ctx.fillStyle = `rgba(34, 243, 168, ${alpha.toFixed(2)})`;
                    ctx.beginPath();
                    ctx.arc(bx, by, 3, 0, Math.PI * 2);
                    ctx.fill();

                    if (b.neutralized > 1.38) {
                        blips.splice(i, 1);
                    }
                } else {
                    const pulse = 0.65 + 0.35 * Math.sin(pulseTick + b.phase);
                    ctx.beginPath();
                    ctx.arc(bx, by, b.radius + 3.2 * pulse, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.38 * b.spawnAlpha * pulse).toFixed(2)})`;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();

                    ctx.fillStyle = `rgba(224, 247, 255, ${b.spawnAlpha.toFixed(2)})`;
                    ctx.shadowColor = '#38BDF8';
                    ctx.shadowBlur = 8;
                    ctx.beginPath();
                    ctx.arc(bx, by, b.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }

            ctx.restore();

            sweepAngle = (sweepAngle + 0.02) % (Math.PI * 2);
            window.requestAnimationFrame(drawRadar);
        }

        drawRadar();
    }

    // =========================================================================
    // 2. Staggered Tag Cascade, Scroll Reveal & Card Spotlight
    // =========================================================================
    document.querySelectorAll('.skill-category, .project-card').forEach((card) => {
        card.querySelectorAll('.tag').forEach((tag, idx) => {
            tag.style.setProperty('--tag-delay', `${idx * 28}ms`);
        });
    });

    document.querySelectorAll('.certifications-col .cert-item').forEach((item, idx) => {
        item.style.setProperty('--item-delay', `${idx * 65}ms`);
    });

    document.querySelectorAll('.education-col .edu-item').forEach((item, idx) => {
        item.style.setProperty('--item-delay', `${idx * 100}ms`);
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    document.querySelectorAll('.skill-category, .project-card, .timeline-content.card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    // =========================================================================
    // 3. Bidirectional Hover Links:
    //    (A) Shield Quadrants <-> Skill Rectangles & Circuit Traces
    //    (B) 7-Hexagon Honeycomb Panel <-> Certification Cards Below
    // =========================================================================
    const bastionPieces = {
        tl: document.getElementById('pieceTL'),
        tr: document.getElementById('pieceTR'),
        bl: document.getElementById('pieceBL'),
        br: document.getElementById('pieceBR'),
    };

    const socketCards = Array.from(document.querySelectorAll('.socket-card[data-quadrant]'));
    socketCards.forEach((card) => {
        const q = card.dataset.quadrant;
        const piece = bastionPieces[q];
        const trace = document.getElementById(card.dataset.trace || '');

        const activateQuadrant = () => {
            card.classList.add('card-linked-active');
            if (piece) piece.classList.add('piece-highlight');
            if (trace) trace.classList.add('trace-boost');
        };
        const deactivateQuadrant = () => {
            card.classList.remove('card-linked-active');
            if (piece) piece.classList.remove('piece-highlight');
            if (trace) trace.classList.remove('trace-boost');
        };

        card.addEventListener('mouseenter', activateQuadrant);
        card.addEventListener('mouseleave', deactivateQuadrant);
        if (piece) {
            piece.addEventListener('mouseenter', activateQuadrant);
            piece.addEventListener('mouseleave', deactivateQuadrant);
        }
    });

    // Bidirectional Hex Honeycomb <-> Certification Cards illumination
    const certKeys = ['sal1', 'ccst', 'linux', 'wiz-found', 'wiz-cloud', 'wiz-defend', 'wiz-code'];
    certKeys.forEach((key) => {
        const hexEl = document.querySelector(`.hex-cell[data-cert="${key}"]`);
        const cardEl = document.querySelector(`.cert-item[data-hex="${key}"]`);
        if (!hexEl || !cardEl) return;

        const lightOn = () => {
            hexEl.classList.add('hex-active');
            cardEl.classList.add('cert-active');
        };
        const lightOff = () => {
            hexEl.classList.remove('hex-active');
            cardEl.classList.remove('cert-active');
        };

        // Bottom card -> lights up top hexagon
        cardEl.addEventListener('mouseenter', lightOn);
        cardEl.addEventListener('mouseleave', lightOff);

        // Top hexagon -> lights up bottom certification card
        hexEl.addEventListener('mouseenter', lightOn);
        hexEl.addEventListener('mouseleave', lightOff);
        hexEl.addEventListener('focus', lightOn);
        hexEl.addEventListener('blur', lightOff);
    });

    // =========================================================================
    // 4. Smooth Scroll-Driven Choreography Engine:
    //    - Slower Top Shield Assembly with Visible Union Seams (#bastionTopStage)
    //    - Widely-Separated 4 Skill Rectangles + Connectors + Hub % (#circuitStage)
    //    - Mint-to-Blue Work Experience Power Bus (#experienceTimeline)
    //    - 7-Hexagon Honeycomb Vault Convergence (#hexVaultStage)
    // =========================================================================
    const navProgressFill = document.getElementById('navProgressFill');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

    const bastionTopStage = document.getElementById('bastionTopStage');
    const bastionShieldWrap = document.getElementById('bastionShieldWrap');
    const bastionStatus = document.getElementById('bastionStatus');
    const bastionPct = document.getElementById('bastionPct');
    const pieceCore = document.getElementById('pieceCore');
    const shieldUnionSeams = document.getElementById('shieldUnionSeams');
    const jointEdges = document.querySelectorAll('.piece-joint-edge');

    const circuitStage = document.getElementById('circuitStage');
    const liveTraces = document.querySelectorAll('.live-trace');
    const centralHubChip = document.getElementById('centralHubChip');
    const hubPowerPct = document.getElementById('hubPowerPct');

    const expTimeline = document.getElementById('experienceTimeline');
    const timelineLineFill = document.getElementById('timelineLineFill');
    const busStations = document.querySelectorAll('.bus-station');

    const hexVaultStage = document.getElementById('hexVaultStage');
    const hexVaultWrap = document.getElementById('hexVaultWrap');
    const hexSwordLeft = document.getElementById('hexSwordLeft');
    const hexSwordRight = document.getElementById('hexSwordRight');
    const hexVaultStatus = document.getElementById('hexVaultStatus');
    const hexVaultPct = document.getElementById('hexVaultPct');
    const hexOffsets = {
        hexCenter: [0, 0, 42],
        hexTL: [-72, -60, -28],
        hexTR: [72, -60, 28],
        hexL: [-98, 0, -22],
        hexR: [98, 0, 22],
        hexBL: [-72, 60, 25],
        hexBR: [72, 60, -25],
    };

    // Damped interpolation states so the shield & skill connectors assemble at a deliberate, slower pace
    let shieldTarget = 0;
    let shieldCurrent = 0;
    let circuitTarget = 0;
    let circuitCurrent = 0;
    let hexTarget = 0;
    let hexCurrent = 0;
    let animLoopRunning = false;

    function computeScrollTargets() {
        const vh = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight - vh;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        if (navProgressFill) {
            navProgressFill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        }

        const marker = window.scrollY + vh * 0.35;
        let currentId = sections[0]?.id || 'about';
        for (const sec of sections) {
            if (sec.offsetTop <= marker) currentId = sec.id;
        }
        if (vh + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'contact';
        }
        navLinks.forEach((link) => {
            const target = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', target === currentId);
        });

        // A. Slower Shield Assembly Target (longer scroll travel + gentle curve so it doesn't snap fast)
        if (bastionTopStage) {
            const r = bastionTopStage.getBoundingClientRect();
            const raw = (vh * 0.94 - r.top) / (vh * 0.86);
            const clamped = Math.max(0, Math.min(1, raw));
            // Gentle ease-in-out curve (slower acceleration than cubic ease-out!)
            shieldTarget = clamped < 0.5
                ? 2 * clamped * clamped
                : 1 - Math.pow(-2 * clamped + 2, 2) / 2;
        }

        // B. Widely-Separated 4 Skill Rectangles + Connectors Target
        if (circuitStage) {
            const r = circuitStage.getBoundingClientRect();
            const raw = (vh * 0.92 - r.top) / (r.height * 0.62 + vh * 0.34);
            const clamped = Math.max(0, Math.min(1, raw));
            circuitTarget = 1 - Math.pow(1 - clamped, 2.1);
        }

        // C. Work Experience Mint-to-Blue Power Bus
        if (expTimeline && timelineLineFill) {
            const r = expTimeline.getBoundingClientRect();
            const trigger = vh * 0.68;
            const ratio = Math.max(0, Math.min(1, (trigger - r.top) / r.height));
            timelineLineFill.style.height = `${ratio * 100}%`;

            busStations.forEach((station) => {
                const padTop = station.getBoundingClientRect().top + 28;
                station.classList.toggle('energized', padTop <= trigger);
            });
        }

        // D. 7-Hexagon Honeycomb Vault Target
        if (hexVaultStage) {
            const r = hexVaultStage.getBoundingClientRect();
            const raw = (vh * 0.92 - r.top) / (vh * 0.62);
            const clamped = Math.max(0, Math.min(1, raw));
            hexTarget = 1 - Math.pow(1 - clamped, 2.4);
        }

        startSmoothAssemblyLoop();
    }

    function renderAssemblyFrame() {
        // Slower damping factor (0.068) gives the shield a smooth, deliberate, slow-motion assembly feel
        shieldCurrent += (shieldTarget - shieldCurrent) * 0.068;
        circuitCurrent += (circuitTarget - circuitCurrent) * 0.085;
        hexCurrent += (hexTarget - hexCurrent) * 0.095;

        // 1. Render Top 4-Piece Defense Shield
        if (bastionPieces.tl) {
            const spread = 1 - shieldCurrent;
            bastionPieces.tl.style.transform = `translate(${(-72 * spread).toFixed(2)}px, ${(-56 * spread).toFixed(2)}px) rotate(${(-18 * spread).toFixed(2)}deg)`;
            bastionPieces.tr.style.transform = `translate(${(72 * spread).toFixed(2)}px, ${(-56 * spread).toFixed(2)}px) rotate(${(18 * spread).toFixed(2)}deg)`;
            bastionPieces.bl.style.transform = `translate(${(-68 * spread).toFixed(2)}px, ${(60 * spread).toFixed(2)}px) rotate(${(15 * spread).toFixed(2)}deg)`;
            bastionPieces.br.style.transform = `translate(${(68 * spread).toFixed(2)}px, ${(60 * spread).toFixed(2)}px) rotate(${(-15 * spread).toFixed(2)}deg)`;

            if (pieceCore) {
                const coreScale = 0.55 + 0.45 * shieldCurrent;
                pieceCore.style.transform = `scale(${coreScale.toFixed(3)}) rotate(${((1 - shieldCurrent) * 55).toFixed(1)}deg)`;
                pieceCore.style.opacity = `${(0.35 + 0.65 * shieldCurrent).toFixed(3)}`;
            }

            // Ignite inner union seams brightly as the 4 quadrants approach and lock!
            const seamGlow = Math.max(0, (shieldCurrent - 0.55) / 0.45);
            if (shieldUnionSeams) {
                shieldUnionSeams.style.opacity = seamGlow.toFixed(3);
            }
            jointEdges.forEach((edge) => {
                edge.style.opacity = (0.18 + 0.82 * seamGlow).toFixed(3);
            });

            const pct = Math.round(shieldCurrent * 100);
            if (bastionPct) bastionPct.textContent = `${pct}%`;

            const isLocked = pct >= 96;
            if (bastionShieldWrap) bastionShieldWrap.classList.toggle('bastion-locked', isLocked);
            if (bastionStatus) {
                bastionStatus.classList.toggle('locked', isLocked);
                bastionStatus.textContent = isLocked ? 'DEFENSE SHIELD LOCKED' : 'ASSEMBLING DEFENSE SHIELD';
            }
        }

        // 2. Render Widely-Separated 4 Skill Rectangles + Connectors + Central Circle %
        if (circuitStage) {
            const dashOffset = (1 - circuitCurrent) * 100;
            liveTraces.forEach((tr) => {
                tr.style.strokeDashoffset = dashOffset.toFixed(1);
            });

            const cPct = Math.round(circuitCurrent * 100);
            if (hubPowerPct) hubPowerPct.textContent = `${cPct}%`;
            if (centralHubChip) centralHubChip.classList.toggle('hub-locked', cPct >= 95);

            const isDesktopGrid = window.innerWidth > 768;
            const spread = 1 - circuitCurrent;
            socketCards.forEach((card, idx) => {
                if (isDesktopGrid) {
                    // Noticeably wider initial separation (±72px X, ±38px Y) converging cleanly to 0
                    const dirX = idx % 2 === 0 ? -72 : 72;
                    const dirY = idx < 2 ? -38 : 38;
                    card.style.transform = `translate(${(dirX * spread).toFixed(2)}px, ${(dirY * spread).toFixed(2)}px)`;
                } else {
                    card.style.transform = '';
                }
                card.classList.toggle('is-powered', circuitCurrent > 0.72);
            });
        }

        // 3. Render 7-Cell Hexagonal Honeycomb Vault + Crossed Swords + Celeste Lock Ring
        if (hexVaultStage) {
            const spread = 1 - hexCurrent;
            Object.entries(hexOffsets).forEach(([id, [ox, oy, rot]]) => {
                const el = document.getElementById(id);
                if (!el) return;
                el.style.transform = `translate(${(ox * spread).toFixed(1)}px, ${(oy * spread).toFixed(1)}px) rotate(${(rot * spread).toFixed(1)}deg) scale(${(0.75 + 0.25 * hexCurrent).toFixed(3)})`;
                el.style.opacity = (0.32 + 0.68 * hexCurrent).toFixed(2);
            });

            // Thrust the two crossed swords diagonally behind the honeycomb as it locks
            const rawSword = Math.max(0, Math.min(1, (hexCurrent - 0.6) / 0.38));
            const swordEase = 1 - Math.pow(1 - rawSword, 3);
            const swordSlide = ((1 - swordEase) * 135).toFixed(1);
            if (hexSwordLeft) {
                hexSwordLeft.setAttribute('transform', `translate(0 ${swordSlide})`);
                hexSwordLeft.style.opacity = swordEase.toFixed(3);
            }
            if (hexSwordRight) {
                hexSwordRight.setAttribute('transform', `translate(0 ${swordSlide})`);
                hexSwordRight.style.opacity = swordEase.toFixed(3);
            }

            const hPct = Math.round(hexCurrent * 100);
            const locked = hPct >= 95;
            if (hexVaultPct) hexVaultPct.textContent = `${hPct}%`;
            if (hexVaultWrap) hexVaultWrap.classList.toggle('honeycomb-locked', locked);
            if (hexVaultStatus) {
                hexVaultStatus.textContent = locked ? 'CREDENTIAL HONEYCOMB ACTIVATED' : 'ASSEMBLING CREDENTIAL HONEYCOMB';
                hexVaultStatus.style.color = locked ? '#22F3A8' : '';
            }
        }

        const stillMoving =
            Math.abs(shieldTarget - shieldCurrent) > 0.0015 ||
            Math.abs(circuitTarget - circuitCurrent) > 0.0015 ||
            Math.abs(hexTarget - hexCurrent) > 0.0015;

        if (stillMoving) {
            window.requestAnimationFrame(renderAssemblyFrame);
        } else {
            shieldCurrent = shieldTarget;
            circuitCurrent = circuitTarget;
            hexCurrent = hexTarget;
            animLoopRunning = false;
        }
    }

    function startSmoothAssemblyLoop() {
        if (!animLoopRunning) {
            animLoopRunning = true;
            window.requestAnimationFrame(renderAssemblyFrame);
        }
    }

    window.addEventListener('scroll', computeScrollTargets, { passive: true });
    window.addEventListener('resize', computeScrollTargets, { passive: true });
    computeScrollTargets();

    // =========================================================================
    // 5. Subtle Interactive Cloud Topology Canvas (V3 + Celeste-Verde Nodes)
    // =========================================================================
    const canvas = document.getElementById('cloudCanvas');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const nodeCount = width < 768 ? 22 : 42;
        const maxDist = width < 768 ? 115 : 155;
        const mouse = { x: -9999, y: -9999 };

        const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r: Math.random() * 1.4 + 1.1,
            mint: idx % 4 === 0,
        }));

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener(
            'mousemove',
            (e) => {
                mouse.x = e.clientX;
                mouse.y = e.clientY;
            },
            { passive: true }
        );

        window.addEventListener('mouseleave', () => {
            mouse.x = -9999;
            mouse.y = -9999;
        });

        function drawCloud() {
            ctx.clearRect(0, 0, width, height);
            const scrollOffset = (window.scrollY * 0.08) % height;

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                const renderY = (n.y - scrollOffset + height) % height;

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const mRenderY = (m.y - scrollOffset + height) % height;
                    const dx = n.x - m.x;
                    const dy = renderY - mRenderY;
                    const dist = Math.hypot(dx, dy);

                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * 0.14;
                        ctx.strokeStyle = `rgba(0, 180, 216, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(n.x, renderY);
                        ctx.lineTo(m.x, mRenderY);
                        ctx.stroke();
                    }
                }

                const mdx = n.x - mouse.x;
                const mdy = renderY - mouse.y;
                const mDist = Math.hypot(mdx, mdy);
                if (mDist < 170) {
                    const alpha = (1 - mDist / 170) * 0.25;
                    ctx.strokeStyle = `rgba(34, 243, 168, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(n.x, renderY);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }

                if (mDist < 170) {
                    ctx.fillStyle = 'rgba(34, 243, 168, 0.78)';
                } else {
                    ctx.fillStyle = n.mint ? 'rgba(34, 243, 168, 0.34)' : 'rgba(0, 180, 216, 0.35)';
                }
                ctx.beginPath();
                ctx.arc(n.x, renderY, n.r, 0, Math.PI * 2);
                ctx.fill();
            }

            window.requestAnimationFrame(drawCloud);
        }

        drawCloud();
    }

    // =========================================================================
    // 6. Clean Mobile Menu Toggle
    // =========================================================================
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinksList = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinksList) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navLinksList.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
        });

        navLinksList.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // =========================================================================
    // 7. Email Contact Modal Logic
    // =========================================================================
    const openModalBtn = document.getElementById('openEmailModalBtn');
    const emailModal = document.getElementById('emailModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyFeedback = document.getElementById('copyFeedback');

    if (openModalBtn && emailModal) {
        openModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            emailModal.classList.add('show');
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => emailModal.classList.remove('show'));
        }

        window.addEventListener('click', (e) => {
            if (e.target === emailModal) emailModal.classList.remove('show');
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && emailModal.classList.contains('show')) {
                emailModal.classList.remove('show');
            }
        });

        if (copyEmailBtn && copyFeedback) {
            copyEmailBtn.addEventListener('click', async () => {
                const email = 'carles.comas@outlook.com';
                try {
                    await navigator.clipboard.writeText(email);
                } catch {
                    const textArea = document.createElement('textarea');
                    textArea.value = email;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }
                copyFeedback.style.opacity = '1';
                setTimeout(() => {
                    copyFeedback.style.opacity = '0';
                }, 2000);
            });
        }
    }
});
