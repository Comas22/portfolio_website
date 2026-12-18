document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 1. Interactive Linux Kernel Boot & Session Mount
    // =========================================================================
    const bootGate = document.getElementById('bootGate');
    const bootAuthBtn = document.getElementById('bootAuthBtn');
    const skipBootBtn = document.getElementById('skipBootBtn');
    const replayBootBtn = document.getElementById('replayBootBtn');
    const bootLoginPanel = document.getElementById('bootLoginPanel');
    const bootLogStream = document.getElementById('bootLogStream');
    let booted = false;

    const bootMessages = [
        '<div class="boot-log-line">[ <span class="ok"> OK </span> ] Decrypted LUKS2 volume /dev/nvme0n1p2 (ccomas-sec)</div>',
        '<div class="boot-log-line">[ <span class="ok"> OK </span> ] Mounted Blue Team Arsenal (Splunk · Zeek · Snort · Wireshark)</div>',
        '<div class="boot-log-line">[ <span class="ok"> OK </span> ] Started Hermes Multi-Agent R&amp;D Harness Daemon</div>',
        '<div class="boot-log-line">[ <span class="info">INFO</span> ] Verified TryHackMe SAL1 (Top 1% Global) &amp; Cisco CCST keys</div>',
        '<div class="boot-log-line">[ <span class="ok"> OK </span> ] Synced Wiz Partner Delivery Professional Cloud Sensor</div>',
        '<div class="boot-log-line">[ <span class="ok"> OK </span> ] Launching Hyprland tiling compositor on display :0...</div>',
    ];

    function finishBoot() {
        booted = true;
        if (bootGate) bootGate.classList.add('is-booted');
        document.body.classList.remove('os-boot-locked');
        document.body.classList.add('os-ready');
    }

    function runBootSequence() {
        if (booted) return;
        booted = true;
        if (bootLoginPanel && bootLogStream) {
            bootLoginPanel.hidden = true;
            bootLogStream.hidden = false;
            bootLogStream.innerHTML = '';
            bootMessages.forEach((line, idx) => {
                setTimeout(() => {
                    bootLogStream.insertAdjacentHTML('beforeend', line);
                }, idx * 145);
            });
            setTimeout(finishBoot, bootMessages.length * 145 + 240);
        } else {
            finishBoot();
        }
    }

    if (bootAuthBtn) bootAuthBtn.addEventListener('click', runBootSequence);
    if (skipBootBtn) skipBootBtn.addEventListener('click', finishBoot);
    if (replayBootBtn) {
        replayBootBtn.addEventListener('click', () => {
            booted = false;
            window.scrollTo({ top: 0, behavior: 'instant' });
            document.body.classList.remove('os-ready');
            document.body.classList.add('os-boot-locked');
            if (bootLoginPanel) bootLoginPanel.hidden = false;
            if (bootLogStream) {
                bootLogStream.hidden = true;
                bootLogStream.innerHTML = '';
            }
            if (bootGate) bootGate.classList.remove('is-booted');
        });
    }
    window.addEventListener('keydown', (e) => {
        if (!booted && e.key === 'Enter') {
            e.preventDefault();
            runBootSequence();
        }
    });

    // Live Barcelona Clock in Waybar
    const bcnClock = document.getElementById('bcnClock');
    function updateClock() {
        if (!bcnClock) return;
        try {
            const now = new Date().toLocaleTimeString('en-GB', {
                timeZone: 'Europe/Madrid',
                hour12: false,
            });
            bcnClock.textContent = `BCN ${now}`;
        } catch {
            bcnClock.textContent = 'BCN ONLINE';
        }
    }
    updateClock();
    setInterval(updateClock, 1000);

    // =========================================================================
    // 2. Real Interactive SOC zsh Terminal
    // =========================================================================
    const termOutput = document.getElementById('termOutput');
    const termForm = document.getElementById('termForm');
    const termInput = document.getElementById('termInput');
    const focusTermBtn = document.getElementById('focusTermBtn');

    if (focusTermBtn && termInput) {
        focusTermBtn.addEventListener('click', () => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => termInput.focus(), 350);
        });
    }

    function appendTermHTML(cmd, html) {
        if (!termOutput) return;
        const block = document.createElement('div');
        block.className = 'term-entry';
        block.innerHTML = `<div class="term-line"><span class="term-prompt">ccomas@soc-bcn:~$</span> <span class="term-cmd">${cmd}</span></div><div class="term-line">${html}</div>`;
        termOutput.appendChild(block);
        termOutput.scrollTop = termOutput.scrollHeight;
    }

    function executeCommand(raw) {
        const cmd = raw.trim();
        if (!cmd) return;
        const lower = cmd.toLowerCase();

        if (lower === 'clear') {
            if (termOutput) termOutput.innerHTML = '';
            return;
        }

        let response = '';
        if (lower === 'help') {
            response =
                'Available commands: <code>whoami</code>, <code>scan --skills</code>, <code>experience</code>, <code>nova-phish</code>, <code>certs --wiz</code>, <code>cv</code>, <code>contact</code>, <code>clear</code>';
        } else if (lower === 'whoami') {
            response =
                '<strong>Carles Comas Pérez</strong> — Cybersecurity Analyst (SOC / Blue Team &amp; AI Automation) based in Barcelona. Certified TryHackMe SAL1 (Top 1%) &amp; Cisco CCST; R&amp;D &amp; MDR experience with Hermes AI harnesses.';
        } else if (lower.startsWith('scan') || lower === 'skills') {
            response =
                '[+] Loaded 45 modules:<br>• <span style="color:#22F3A8">Blue Team:</span> Splunk, Kibana, Zeek, Snort, Wireshark, Sysmon, Volatility, MITRE ATT&amp;CK<br>• <span style="color:#38BDF8">Infra:</span> Linux, Windows, AD, GPO, pfSense, VLAN, VPN, Docker<br>• <span style="color:#FBBF24">AI/Dev:</span> Hermes Harnesses, LangChain, SDD/TDD, Python, Bash, SQL';
        } else if (lower === 'nova-phish') {
            response =
                '[NOVA-PHISH] Parsing <code>invoice_urgent.eml</code>...<br>↳ SPF: <span style="color:#F87171">SOFTFAIL</span> | Reply-To mismatch detected<br>↳ IoCs: 2 malicious domains flagged via Threat Intel APIs<br>↳ LangChain SOC Triage: <strong style="color:#FBBF24">QUARANTINE (Confidence 98%)</strong>';
        } else if (lower.startsWith('certs') || lower === 'wiz') {
            response =
                '✓ TryHackMe SAL1 (Certified · Top 1% Global)<br>✓ Cisco CCST Cybersecurity (Certified)<br>✓ Linux Essentials (Completed)<br>✓ Wiz Partner Technical Foundations (Completed)<br>⟳ Wiz Cloud / Defend / Code Delivery Pro (In Progress · Dec 2026)';
        } else if (lower === 'experience' || lower === 'career') {
            response =
                '1. <strong>Ciberia Tech</strong> — R&amp;D &amp; MDR Intern (09/2026–12/2026)<br>2. <strong>Blastaway Studios S.L.</strong> — Asst. PM, Audio Eng. &amp; Scripting (2023–2025)<br>3. <strong>Idea Sonora</strong> — IT Infrastructure Admin &amp; Audio Eng. (2018–2023)';
        } else if (lower === 'cv') {
            response =
                'Opening <a href="media/Carles_Comas_Perez_CV.pdf" target="_blank" rel="noopener noreferrer" style="color:#22F3A8;text-decoration:underline">Carles_Comas_Perez_CV.pdf</a>...';
        } else if (lower === 'contact') {
            response = 'Email: <span style="color:#22F3A8">carles.comas@outlook.com</span> | GitHub: Comas22 | TryHackMe: C.Comas';
            document.getElementById('emailModal')?.classList.add('show');
        } else {
            response = `zsh: command not found: <code>${cmd.replace(/[<>&"]/g, '')}</code>. Type <code>help</code> for available commands.`;
        }

        appendTermHTML(cmd.replace(/[<>&"]/g, ''), response);
    }

    if (termForm && termInput) {
        termForm.addEventListener('submit', (e) => {
            e.preventDefault();
            executeCommand(termInput.value);
            termInput.value = '';
        });
    }

    document.querySelectorAll('.cmd-chip').forEach((chip) => {
        chip.addEventListener('click', () => executeCommand(chip.dataset.cmd || 'help'));
    });

    // =========================================================================
    // 3. Skill Kernel Module Inspector + Scroll-Spawning Tiling Windows
    // =========================================================================
    const skillInspector = document.getElementById('skillInspector');
    document.querySelectorAll('.skill-win .os-tag').forEach((tag) => {
        const inspect = () => {
            if (!skillInspector) return;
            const mod = tag.closest('.skill-win')?.dataset.module || 'kernel.ko';
            const domain = tag.dataset.domain || 'Active Security Module';
            skillInspector.innerHTML = `<i class="fas fa-circle-check" style="color:#22F3A8"></i> <span>[${mod}] <strong>${tag.textContent}</strong> &mdash; ${domain}</span>`;
        };
        tag.addEventListener('mouseenter', inspect);
        tag.addEventListener('click', inspect);
    });

    const mountObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-mounted');
                }
            });
        },
        { threshold: 0.12 }
    );
    document.querySelectorAll('.tile-build').forEach((el) => mountObserver.observe(el));

    // =========================================================================
    // 4. Executable Lab Simulators (Nova Phish & pfSense Enterprise Lab)
    // =========================================================================
    const runPhishSimBtn = document.getElementById('runPhishSimBtn');
    const phishSimConsole = document.getElementById('phishSimConsole');
    let phishRunning = false;

    if (runPhishSimBtn && phishSimConsole) {
        runPhishSimBtn.addEventListener('click', () => {
            if (phishRunning) return;
            phishRunning = true;
            const steps = [
                '[1/4] Parsing <code>sample_invoice_spoof.eml</code> headers (SPF/DKIM/DMARC)...',
                '[2/4] Extracted 3 IoCs: <code>185.220.101.42</code>, <code>login-ms365-verify[.]net</code>, SHA256 attachment hash.',
                '[3/4] Querying Threat Intel APIs -> IP &amp; domain flagged malicious (94/100).',
                '[4/4] <strong style="color:#22F3A8">LangChain SOC Triage Complete:</strong> High-Risk Credential Phishing &mdash; Automated Ticket &amp; Blocklist Rule Generated.',
            ];
            phishSimConsole.innerHTML = '';
            steps.forEach((s, i) => {
                setTimeout(() => {
                    phishSimConsole.innerHTML = s;
                    if (i === steps.length - 1) phishRunning = false;
                }, i * 520);
            });
        });
    }

    const runAclSimBtn = document.getElementById('runAclSimBtn');
    const aclSimConsole = document.getElementById('aclSimConsole');
    let aclRunning = false;

    if (runAclSimBtn && aclSimConsole) {
        runAclSimBtn.addEventListener('click', () => {
            if (aclRunning) return;
            aclRunning = true;
            const steps = [
                '[TEST 1] VLAN 20 (Workstation) -> VLAN 10 (AD Domain Controller :389 LDAP): <strong style="color:#22F3A8">PASS [AUTHENTICATED]</strong>',
                '[TEST 2] VLAN 99 (DMZ Web) -> VLAN 10 (Active Directory :445 SMB): <strong style="color:#F87171">BLOCKED BY PFSENSE ACL #04</strong>',
                '[SUMMARY] <strong style="color:#38BDF8">Zero lateral movement paths detected.</strong> VLAN segmentation &amp; GPO policies verified.',
            ];
            aclSimConsole.innerHTML = '';
            steps.forEach((s, i) => {
                setTimeout(() => {
                    aclSimConsole.innerHTML = s;
                    if (i === steps.length - 1) aclRunning = false;
                }, i * 600);
            });
        });
    }

    // =========================================================================
    // 5. Scroll Progress, Active Waybar Workspace & Audit Stream Bus
    // =========================================================================
    const waybarProgressFill = document.getElementById('waybarProgressFill');
    const wsPills = document.querySelectorAll('.ws-pill');
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));
    const auditTimeline = document.getElementById('auditTimeline');
    const auditBusFill = document.getElementById('auditBusFill');
    const auditNodes = document.querySelectorAll('.audit-node');

    function onScroll() {
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        if (waybarProgressFill) {
            waybarProgressFill.style.width = `${Math.min(100, Math.max(0, dh > 0 ? (window.scrollY / dh) * 100 : 0))}%`;
        }

        const marker = window.scrollY + window.innerHeight * 0.35;
        let currentId = 'about';
        for (const s of sections) {
            if (s.offsetTop <= marker) currentId = s.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'contact';
        }
        wsPills.forEach((p) => p.classList.toggle('active', p.dataset.ws === currentId));

        if (auditTimeline && auditBusFill) {
            const rect = auditTimeline.getBoundingClientRect();
            const trigger = window.innerHeight * 0.7;
            const ratio = Math.max(0, Math.min(1, (trigger - rect.top) / rect.height));
            auditBusFill.style.height = `${ratio * 100}%`;
            auditNodes.forEach((node) => {
                const pinTop = node.getBoundingClientRect().top + 20;
                node.classList.toggle('is-lit', pinTop <= trigger);
            });
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    // =========================================================================
    // 6. Subtle Network Packet Canvas Background
    // =========================================================================
    const bgCanvas = document.getElementById('osBgCanvas');
    if (bgCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ctx = bgCanvas.getContext('2d');
        let w = (bgCanvas.width = window.innerWidth);
        let h = (bgCanvas.height = window.innerHeight);
        const packets = Array.from({ length: w < 768 ? 16 : 30 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            speed: 0.35 + Math.random() * 0.75,
            horiz: Math.random() > 0.5,
            color: Math.random() > 0.5 ? 'rgba(34, 243, 168, 0.35)' : 'rgba(56, 189, 248, 0.35)',
        }));

        window.addEventListener('resize', () => {
            w = bgCanvas.width = window.innerWidth;
            h = bgCanvas.height = window.innerHeight;
        });

        function drawPackets() {
            ctx.clearRect(0, 0, w, h);
            for (const p of packets) {
                if (p.horiz) {
                    p.x = (p.x + p.speed) % w;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(p.x, p.y, 12, 1.5);
                } else {
                    p.y = (p.y + p.speed) % h;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(p.x, p.y, 1.5, 12);
                }
            }
            requestAnimationFrame(drawPackets);
        }
        drawPackets();
    }

    // =========================================================================
    // 7. Mobile Drawer & Email Modal
    // =========================================================================
    const mobileWsBtn = document.getElementById('mobileWsBtn');
    const mobileWsDrawer = document.getElementById('mobileWsDrawer');
    if (mobileWsBtn && mobileWsDrawer) {
        mobileWsBtn.addEventListener('click', () => {
            const willOpen = mobileWsDrawer.hidden;
            mobileWsDrawer.hidden = !willOpen;
            mobileWsBtn.setAttribute('aria-expanded', String(willOpen));
        });
        mobileWsDrawer.querySelectorAll('a').forEach((a) =>
            a.addEventListener('click', () => {
                mobileWsDrawer.hidden = true;
                mobileWsBtn.setAttribute('aria-expanded', 'false');
            })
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
