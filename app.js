document.addEventListener('DOMContentLoaded', () => {
    // 1. Assign staggered cascade delays to tags & credential items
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

    // 2. Scroll Reveal Observer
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

    // 3. Cursor-Tracking Spotlight on Cards
    document.querySelectorAll('.skill-category, .project-card, .timeline-content.card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    // 4. Scroll Progress Bar, Active Nav Link & Experience Timeline Fill
    const navProgressFill = document.getElementById('navProgressFill');
    const expTimeline = document.getElementById('experienceTimeline');
    const timelineLineFill = document.getElementById('timelineLineFill');
    const timelineDots = document.querySelectorAll('.timeline-dot');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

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

    // 5. Subtle Interactive Cloud Topology Canvas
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

                // Connect nearby nodes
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

                // Subtle connection to cursor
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

    // 6. Clean Mobile Menu Toggle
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

    // 7. Email Contact Modal Logic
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
