document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 0. Interactive Aegis Shield Entry Gate + Particle Explosion Engine
    // =========================================================================
    const aegisGate = document.getElementById('aegisGate');
    const shieldTrigger = document.getElementById('shieldTrigger');
    const skipGateBtn = document.getElementById('skipGateBtn');
    const replayShieldBtn = document.getElementById('replayShieldBtn');
    const entryShieldStage = document.getElementById('entryShieldStage');
    const burstCanvas = document.getElementById('aegisBurstCanvas');
    let gateDismissed = false;

    // 3D subtle mouse tilt on entry shield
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

    // Slow-Motion Supernova Explosion Engine (Charge -> Bloom -> Starlight Shards & 3 Shockwaves)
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
                color: kind > 0.85 ? '#E0F7FF' : kind > 0.35 ? '#38BDF8' : '#00B4D8',
            };
        });

        const rings = [
            { r: 16, alpha: 0.92, speed: 12.5, drag: 0.978, width: 3.2, color: '224, 247, 255' },
            { r: 10, alpha: 0.72, speed: 8.5, drag: 0.982, width: 2.0, color: '56, 189, 248' },
            { r: 6, alpha: 0.48, speed: 5.4, drag: 0.986, width: 1.4, color: '0, 180, 216' },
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
                // Smooth slow-motion deceleration
                p.vx *= 0.978;
                p.vy *= 0.978;
                p.rot += p.vRot;
                p.alpha -= p.decay;

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);

                // Subtle supernova light trail
                ctx.strokeStyle = p.color;
                ctx.lineWidth = p.isShard ? 1.4 : 1;
                ctx.beginPath();
                ctx.moveTo(p.px, p.py);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();

                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.shadowColor = '#38BDF8';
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

        // Phase 1: Brief implosion / charge
        aegisGate.classList.add('is-charging');

        // Phase 2: Slow-motion Supernova Detonation + Piece-by-Piece Page Assembly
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

    if (shieldTrigger) {
        shieldTrigger.addEventListener('click', () => openPortfolio(true));
    }

    if (skipGateBtn) {
        skipGateBtn.addEventListener('click', () => openPortfolio(false));
    }

    if (replayShieldBtn) {
        replayShieldBtn.addEventListener('click', replayGate);
    }

    window.addEventListener('keydown', (e) => {
        if (!gateDismissed && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openPortfolio(true);
        }
    });

    // =========================================================================
    // 1. Staggered Cascade Delays for Tags & Credential Items
    // =========================================================================
    document.querySelectorAll('.skill-category, .project-card').forEach((card) => {
        card.querySelectorAll('.tag').forEach((tag, idx) => {
            tag.style.setProperty('--tag-delay', `${idx * 32}ms`);
        });
    });

    document.querySelectorAll('.certifications-col .cert-item').forEach((item, idx) => {
        item.style.setProperty('--item-delay', `${idx * 70}ms`);
    });

    document.querySelectorAll('.education-col .edu-item').forEach((item, idx) => {
        item.style.setProperty('--item-delay', `${idx * 110}ms`);
    });

    // =========================================================================
    // 2. Scroll Reveal Observer
    // =========================================================================
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // =========================================================================
    // 3. Cursor Spotlight + Skill Card <-> Shield Quadrant Hover Link
    // =========================================================================
    document.querySelectorAll('.skill-category, .project-card, .timeline-content.card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    const bastionPieces = {
        tl: document.getElementById('pieceTL'),
        tr: document.getElementById('pieceTR'),
        bl: document.getElementById('pieceBL'),
        br: document.getElementById('pieceBR'),
    };

    document.querySelectorAll('.skill-category[data-quadrant]').forEach((card) => {
        const q = card.dataset.quadrant;
        const piece = bastionPieces[q];
        if (!piece) return;
        card.addEventListener('mouseenter', () => piece.classList.add('piece-highlight'));
        card.addEventListener('mouseleave', () => piece.classList.remove('piece-highlight'));
    });

    // =========================================================================
    // 4. Scroll-Driven Bastion Shield Assembly + Nav Progress + Timeline Spine
    // =========================================================================
    const navProgressFill = document.getElementById('navProgressFill');
    const expTimeline = document.getElementById('experienceTimeline');
    const timelineLineFill = document.getElementById('timelineLineFill');
    const timelineDots = document.querySelectorAll('.timeline-dot');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

    const bastionLayout = document.getElementById('bastionLayout');
    const bastionShieldWrap = document.getElementById('bastionShieldWrap');
    const bastionStatus = document.getElementById('bastionStatus');
    const bastionPct = document.getElementById('bastionPct');
    const pieceCore = document.getElementById('pieceCore');

    function updateBastionShield() {
        if (!bastionLayout || !bastionPieces.tl) return;
        const rect = bastionLayout.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when top enters lower viewport, 1 when comfortably in center/bottom
        const raw = (vh * 0.85 - rect.top) / (rect.height * 0.72 + vh * 0.25);
        const t = Math.max(0, Math.min(1, raw));
        // Smooth ease-out cubic
        const ease = 1 - Math.pow(1 - t, 3);
        const spread = 1 - ease;

        bastionPieces.tl.style.transform = `translate(${-56 * spread}px, ${-48 * spread}px) rotate(${-18 * spread}deg)`;
        bastionPieces.tr.style.transform = `translate(${56 * spread}px, ${-48 * spread}px) rotate(${18 * spread}deg)`;
        bastionPieces.bl.style.transform = `translate(${-52 * spread}px, ${54 * spread}px) rotate(${15 * spread}deg)`;
        bastionPieces.br.style.transform = `translate(${52 * spread}px, ${54 * spread}px) rotate(${-15 * spread}deg)`;

        if (pieceCore) {
            const coreScale = 0.55 + 0.45 * ease;
            pieceCore.style.transform = `scale(${coreScale.toFixed(3)}) rotate(${(1 - ease) * 60}deg)`;
            pieceCore.style.opacity = `${(0.35 + 0.65 * ease).toFixed(3)}`;
        }

        const pct = Math.round(ease * 100);
        if (bastionPct) bastionPct.textContent = `${pct}%`;

        const isLocked = pct >= 96;
        if (bastionShieldWrap) bastionShieldWrap.classList.toggle('bastion-locked', isLocked);
        if (bastionStatus) {
            bastionStatus.classList.toggle('locked', isLocked);
            bastionStatus.textContent = isLocked ? 'DEFENSE PERIMETER LOCKED' : 'ASSEMBLING DEFENSE SHIELD';
        }
    }

    // =========================================================================
    // 4.5. Scroll-Constructed Foundation & Certification Wall (#education)
    // =========================================================================
    const wallStage = document.getElementById('wallStage');
    const wallStatus = document.getElementById('wallStatus');
    const wallPct = document.getElementById('wallPct');
    const wallBlocks = Array.from(document.querySelectorAll('.wall-block')).sort(
        (a, b) => Number(a.dataset.order) - Number(b.dataset.order)
    );

    const wallBlockMap = {};
    wallBlocks.forEach((b) => {
        if (b.dataset.block) wallBlockMap[b.dataset.block] = b;
    });

    document.querySelectorAll('[data-wall-block]').forEach((card) => {
        const block = wallBlockMap[card.dataset.wallBlock];
        if (!block) return;
        card.addEventListener('mouseenter', () => block.classList.add('block-highlight'));
        card.addEventListener('mouseleave', () => block.classList.remove('block-highlight'));
    });

    function updateFoundationWall() {
        if (!wallStage || wallBlocks.length === 0) return;
        const rect = wallStage.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 as wall enters lower viewport -> 1 as it reaches upper-middle viewport
        const raw = (vh * 0.92 - rect.top) / (vh * 0.55 + rect.height * 0.4);
        const t = Math.max(0, Math.min(1, raw));
        const placedCount = Math.round(t * wallBlocks.length);

        wallBlocks.forEach((block, idx) => {
            block.classList.toggle('is-placed', idx < placedCount);
        });

        const pct = Math.round(t * 100);
        if (wallPct) wallPct.textContent = `${pct}%`;
        if (wallStatus) {
            const fortified = pct >= 95;
            wallStatus.classList.toggle('fortified', fortified);
            if (fortified) {
                wallStatus.textContent = 'FOUNDATION & WALL FORTIFIED';
            } else if (placedCount > 2) {
                wallStatus.textContent = 'STACKING CERTIFICATION WALL...';
            } else {
                wallStatus.textContent = 'LAYING ACADEMIC FOUNDATIONS...';
            }
        }
    }

    let scrollTicking = false;
    function updateScrollEffects() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        if (navProgressFill) {
            navProgressFill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        }

        // Active nav link
        const marker = window.scrollY + window.innerHeight * 0.35;
        let currentId = sections[0]?.id || 'about';
        for (const sec of sections) {
            if (sec.offsetTop <= marker) currentId = sec.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'contact';
        }
        navLinks.forEach((link) => {
            const target = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', target === currentId);
        });

        // Update scroll-assembled Defense Shield & Foundation Wall
        updateBastionShield();
        updateFoundationWall();

        // Experience timeline progressive cyan line
        if (expTimeline && timelineLineFill) {
            const rect = expTimeline.getBoundingClientRect();
            const trigger = window.innerHeight * 0.68;
            const ratio = Math.max(0, Math.min(1, (trigger - rect.top) / rect.height));
            timelineLineFill.style.height = `${ratio * 100}%`;

            timelineDots.forEach((dot) => {
                const dotTop = dot.getBoundingClientRect().top;
                dot.classList.toggle('lit', dotTop <= trigger);
            });
        }

        scrollTicking = false;
    }

    window.addEventListener(
        'scroll',
        () => {
            if (!scrollTicking) {
                scrollTicking = true;
                window.requestAnimationFrame(updateScrollEffects);
            }
        },
        { passive: true }
    );
    window.addEventListener('resize', updateScrollEffects, { passive: true });
    updateScrollEffects();

    // =========================================================================
    // 5. Subtle Interactive Cloud Topology Canvas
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

        const nodes = Array.from({ length: nodeCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r: Math.random() * 1.4 + 1.1,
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
                    ctx.strokeStyle = `rgba(0, 180, 216, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(n.x, renderY);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }

                ctx.fillStyle = mDist < 170 ? 'rgba(0, 180, 216, 0.7)' : 'rgba(0, 180, 216, 0.35)';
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
