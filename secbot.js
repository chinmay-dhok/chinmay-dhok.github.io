/* ==========================================================================
   SecBot — Auto-Adapting Festival Mascot, Threat Brief & AI Pulse
   Strict CSP safe: zero inline scripts, zero inline event handlers, DOM APIs only.
   ========================================================================== */
(() => {
    'use strict';

    if (document.getElementById('secbot-root')) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs = {}, text) => {
        const node = document.createElement(tag);
        Object.entries(attrs).forEach(([k, v]) => {
            if (k === 'class') node.className = v;
            else node.setAttribute(k, v);
        });
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const svgEl = (tag, attrs = {}) => {
        const node = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        return node;
    };

    // Year-aware festival calendar (India + global highlights)
    const FESTIVALS = [
        {
            id: 'christmas',
            label: 'Christmas',
            badge: '🎅 Christmas Edition',
            accent: '#ef4444',
            greeting: 'Merry Christmas! Keep your buckets private & your audit list checked twice.',
            glyphs: ['❄', '✦', '·', '✻'],
            match: (y, m, d) => m === 12 && d >= 20 && d <= 27
        },
        {
            id: 'newyear',
            label: 'New Year',
            badge: '🎉 New Year Edition',
            accent: '#a855f7',
            greeting: 'Happy New Year! Wishing you 99.99% uptime and zero critical CVEs.',
            glyphs: ['✦', '★', '·', '✧'],
            match: (y, m, d) => (m === 12 && d >= 28) || (m === 1 && d <= 3)
        },
        {
            id: 'sankranti',
            label: 'Sankranti',
            badge: '🪁 Makar Sankranti',
            accent: '#f59e0b',
            greeting: 'Happy Makar Sankranti & Pongal! Fly high, keep egress locked tight.',
            glyphs: ['◆', '✦', '·', '◇'],
            match: (y, m, d) => m === 1 && d >= 13 && d <= 16
        },
        {
            id: 'republic',
            label: 'Republic Day',
            badge: '🇮🇳 Republic Day',
            accent: '#f97316',
            greeting: 'Happy Republic Day! Resilient systems, sovereign trust, Zero-Trust by design.',
            glyphs: ['●', '✦', '·'],
            match: (y, m, d) => m === 1 && d >= 25 && d <= 27
        },
        {
            id: 'holi',
            label: 'Holi',
            badge: '🎨 Holi Edition',
            accent: '#ec4899',
            greeting: 'Happy Holi! Splash colors on the UI, keep your CSP headers crystal strict.',
            glyphs: ['●', '✦', '◉', '·'],
            match: (y, m, d) =>
                (y === 2026 && m === 3 && d >= 3 && d <= 5) ||
                (y === 2027 && m === 3 && d >= 21 && d <= 23) ||
                (y === 2028 && m === 3 && d >= 10 && d <= 12)
        },
        {
            id: 'independence',
            label: 'Independence',
            badge: '🇮🇳 Independence Day',
            accent: '#22c55e',
            greeting: 'Happy Independence Day! Celebrate freedom from static keys & legacy VPNs.',
            glyphs: ['●', '✦', '·'],
            match: (y, m, d) => m === 8 && d >= 14 && d <= 16
        },
        {
            id: 'ganesh',
            label: 'Ganeshotsav',
            badge: '🪔 Ganesh Chaturthi',
            accent: '#fb923c',
            greeting: 'Ganpati Bappa Morya! Removing obstacles, bugs, and cloud misconfigs.',
            glyphs: ['✦', '·', '✧'],
            match: (y, m, d) =>
                (y === 2026 && m === 9 && d >= 13 && d <= 24) ||
                (y === 2027 && m === 9 && d >= 3 && d <= 14)
        },
        {
            id: 'dussehra',
            label: 'Dussehra',
            badge: '🏹 Navratri / Dussehra',
            accent: '#f59e0b',
            greeting: 'Happy Dussehra! Victory of least privilege over IAM wildcard chaos.',
            glyphs: ['✦', '★', '·'],
            match: (y, m, d) =>
                (y === 2026 && m === 10 && d >= 18 && d <= 22) ||
                (y === 2027 && m === 10 && d >= 7 && d <= 11)
        },
        {
            id: 'diwali',
            label: 'Diwali',
            badge: '🪔 Diwali Edition',
            accent: '#facc15',
            greeting: 'Happy Diwali! Bright lights, clean logs, and zero dark-web leaks.',
            glyphs: ['✦', '✧', '·', '★'],
            match: (y, m, d) =>
                (y === 2026 && m === 11 && d >= 6 && d <= 11) ||
                (y === 2027 && m === 10 && d >= 27 && d <= 31) ||
                (y === 2028 && m === 10 && d >= 15 && d <= 19)
        }
    ];

    const DEFAULT_MODE = {
        id: 'default',
        label: 'Classic',
        badge: '🛡️ Zero-Trust SecBot',
        accent: '#60a5fa',
        greeting: 'All shields nominal. Tap me for trending threats, AI updates, or a quick laugh.',
        glyphs: ['✦', '·']
    };

    const detectFestival = () => {
        const now = new Date();
        const y = now.getFullYear();
        const m = now.getMonth() + 1;
        const d = now.getDate();
        return FESTIVALS.find((f) => f.match(y, m, d)) || DEFAULT_MODE;
    };

    // Curated Threat / AI / Quip feeds (static-safe, easy to auto-refresh via GitHub Actions JSON later)
    const FEEDS = {
        threats: [
            {
                tag: 'ZERO-DAY WATCH',
                title: 'Edge Appliance & VPN Exploitation',
                detail: 'Attackers keep targeting internet-facing VPNs, firewalls, and SSO gateways before patch windows close.',
                url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
                cta: 'Check CISA KEV'
            },
            {
                tag: 'SUPPLY CHAIN',
                title: 'Malicious Packages & Poisoned CI Actions',
                detail: 'Pin dependencies, enforce SHA-pinned GitHub Actions, and run automated secret + Trivy scans on every PR.',
                url: 'https://thehackernews.com/',
                cta: 'The Hacker News'
            },
            {
                tag: 'IDENTITY / PHISHING',
                title: 'Adversary-in-the-Middle (AiTM) MFA Replay',
                detail: 'Session-token phishing bypasses legacy OTP codes — move critical admins to phishing-resistant FIDO2/Passkeys.',
                url: 'https://www.bleepingcomputer.com/',
                cta: 'BleepingComputer'
            },
            {
                tag: 'CLOUD SECURITY',
                title: 'Misconfigured Storage & Over-Scoped Tokens',
                detail: 'Enforce Public Access Prevention, UBLA, and short-lived Workload Identity Federation instead of static keys.',
                url: 'sparks/daily-news.html',
                cta: 'Daily Security Brief'
            }
        ],
        ai: [
            {
                tag: 'AGENTIC AI',
                title: 'Tool-Using Models & MCP Ecosystems',
                detail: 'Frontier models now ship with long-context reasoning, autonomous coding loops, and standardized tool protocols.',
                url: 'gemini-spark.html',
                cta: 'Explore AI Agents'
            },
            {
                tag: 'AI SECURITY',
                title: 'Prompt Injection & Least-Privilege Agents',
                detail: 'Treat every LLM output as untrusted input: sandbox tool execution, scope credentials, and log every action.',
                url: 'strategic-playbook.html',
                cta: 'AI Strategy Playbook'
            },
            {
                tag: 'MODEL RELEASES',
                title: 'Faster Flash & Reasoning Model Tiers',
                detail: 'Teams pair lightweight low-latency models for triage with deeper reasoning models for architecture & code audits.',
                url: 'https://openai.com/news/',
                cta: 'OpenAI News'
            },
            {
                tag: 'GOOGLE AI',
                title: 'Gemini Updates & Multimodal Workflows',
                detail: 'Native multimodal understanding, code execution, and scheduled agent workflows accelerate everyday SecOps.',
                url: 'https://blog.google/technology/ai/',
                cta: 'Google AI Blog'
            }
        ],
        quips: [
            { tag: 'DNS LAW', title: "It's never DNS.", detail: "There's no way it's DNS. Spoiler alert: it was DNS." },
            { tag: 'IAM WISDOM', title: 'Temporary Admin Access', detail: 'Nothing in cloud engineering is more permanent than a "temporary" wildcard policy.' },
            { tag: 'APPSEC', title: 'Zero Inline Scripts', detail: 'Adding unsafe-inline to fix one button is like removing the front door because you lost your keys.' },
            { tag: 'GRC', title: 'Audit Season', detail: 'Santa makes a list and checks it twice — basically an ISO 27001 Stage-2 audit with cookies.' }
        ]
    };

    let currentFest = detectFestival();
    let activeTab = 'threats';
    let feedIdx = { threats: 0, ai: 0, quips: 0 };
    let snowLayer = null;

    // Build adorable SVG SecBot mascot with dynamic festival hat/accessory
    const buildMascotSvg = (festId) => {
        const s = svgEl('svg', { viewBox: '0 0 80 84', width: '58', height: '62', 'aria-hidden': 'true', class: 'secbot-svg' });

        // Soft shadow
        s.appendChild(svgEl('ellipse', { cx: '40', cy: '76', rx: '20', ry: '4.5', fill: 'rgba(0,0,0,0.35)' }));

        // Antenna
        s.appendChild(svgEl('line', { x1: '40', y1: '24', x2: '40', y2: '15', stroke: 'currentColor', 'stroke-width': '3', 'stroke-linecap': 'round' }));
        s.appendChild(svgEl('circle', { cx: '40', cy: '13', r: '3.6', fill: currentFest.accent, class: 'secbot-antenna-dot' }));

        // Ears / side sensors
        s.appendChild(svgEl('rect', { x: '11', y: '39', width: '6', height: '14', rx: '3', fill: currentFest.accent }));
        s.appendChild(svgEl('rect', { x: '63', y: '39', width: '6', height: '14', rx: '3', fill: currentFest.accent }));

        // Rounded head/body
        s.appendChild(svgEl('rect', { x: '16', y: '24', width: '48', height: '42', rx: '16', fill: '#181d27', stroke: currentFest.accent, 'stroke-width': '2.5' }));

        // Visor screen
        s.appendChild(svgEl('rect', { x: '23', y: '33', width: '34', height: '20', rx: '9', fill: '#0b0e14' }));

        // Cute glowing eyes + smile
        s.appendChild(svgEl('circle', { cx: '33', cy: '42', r: '3.5', fill: '#7dd3fc', class: 'secbot-eye' }));
        s.appendChild(svgEl('circle', { cx: '47', cy: '42', r: '3.5', fill: '#7dd3fc', class: 'secbot-eye' }));
        s.appendChild(svgEl('path', { d: 'M34 48.5 Q40 52.5 46 48.5', fill: 'none', stroke: '#7dd3fc', 'stroke-width': '2', 'stroke-linecap': 'round' }));

        // Tiny shield badge on belly
        s.appendChild(svgEl('path', { d: 'M40 56 L45 58 V62 C45 64.5 42.7 66 40 67 C37.3 66 35 64.5 35 62 V58 Z', fill: currentFest.accent }));

        // Dynamic Festival Accessory
        if (festId === 'christmas') {
            // Santa Hat
            s.appendChild(svgEl('path', { d: 'M21 26 Q40 3 62 24 Z', fill: '#dc2626' }));
            s.appendChild(svgEl('rect', { x: '18', y: '22', width: '44', height: '6.5', rx: '3.2', fill: '#f8fafc' }));
            s.appendChild(svgEl('circle', { cx: '63', cy: '23', r: '4.2', fill: '#f8fafc' }));
        } else if (festId === 'newyear') {
            // Party Hat
            s.appendChild(svgEl('path', { d: 'M27 25 L40 4 L53 25 Z', fill: '#9333ea' }));
            s.appendChild(svgEl('path', { d: 'M31 19 H49 M34 13 H46', stroke: '#facc15', 'stroke-width': '2', 'stroke-linecap': 'round' }));
            s.appendChild(svgEl('circle', { cx: '40', cy: '4', r: '3.8', fill: '#facc15' }));
        } else if (festId === 'diwali' || festId === 'ganesh' || festId === 'dussehra') {
            // Festive glowing tilak + crown sparkle
            s.appendChild(svgEl('path', { d: 'M40 5 C43 10 43 14 40 16 C37 14 37 10 40 5 Z', fill: '#facc15' }));
            s.appendChild(svgEl('circle', { cx: '40', cy: '28.5', r: '2', fill: '#fb923c' }));
        } else if (festId === 'republic' || festId === 'independence') {
            // Tricolor headband ribbon
            s.appendChild(svgEl('rect', { x: '20', y: '24', width: '40', height: '2.6', rx: '1.3', fill: '#ff9933' }));
            s.appendChild(svgEl('rect', { x: '20', y: '26.6', width: '40', height: '2.4', rx: '1', fill: '#ffffff' }));
            s.appendChild(svgEl('rect', { x: '20', y: '29', width: '40', height: '2.6', rx: '1.3', fill: '#138808' }));
        } else if (festId === 'holi') {
            // Colorful gulal dots on cheeks/hat
            s.appendChild(svgEl('circle', { cx: '26', cy: '26', r: '3.2', fill: '#ec4899' }));
            s.appendChild(svgEl('circle', { cx: '35', cy: '24', r: '2.8', fill: '#facc15' }));
            s.appendChild(svgEl('circle', { cx: '45', cy: '24', r: '3.1', fill: '#22c55e' }));
            s.appendChild(svgEl('circle', { cx: '54', cy: '26', r: '2.9', fill: '#38bdf8' }));
        } else if (festId === 'sankranti') {
            // Mini diamond kite perched on top
            s.appendChild(svgEl('polygon', { points: '40,4 50,14 40,24 30,14', fill: '#f59e0b', stroke: '#fef08a', 'stroke-width': '1.2' }));
        }

        return s;
    };

    const root = el('aside', { id: 'secbot-root', class: 'secbot-root', 'aria-label': 'Interactive SecBot assistant' });
    root.style.setProperty('--secbot-accent', currentFest.accent);

    // Quick floating speech bubble
    const bubble = el('button', { type: 'button', class: 'secbot-bubble' }, currentFest.greeting);
    root.appendChild(bubble);

    // Popover panel (Threats / AI / Quips + Festival Preview)
    const panel = el('section', { class: 'secbot-panel', 'aria-live': 'polite', hidden: '' });

    const panelHead = el('div', { class: 'secbot-panel-head' });
    const festBadge = el('span', { class: 'secbot-fest-badge' }, currentFest.badge);
    const closeBtn = el('button', { type: 'button', class: 'secbot-icon-btn', 'aria-label': 'Close SecBot panel' }, '×');
    panelHead.append(festBadge, closeBtn);

    const tabs = el('div', { class: 'secbot-tabs', role: 'tablist' });
    const tabButtons = [
        { id: 'threats', label: 'Threats & 0-Days' },
        { id: 'ai', label: 'AI & Models' },
        { id: 'quips', label: 'Quips' }
    ].map((t) => {
        const b = el('button', { type: 'button', class: 'secbot-tab', role: 'tab', 'data-tab': t.id }, t.label);
        tabs.appendChild(b);
        return b;
    });

    const card = el('div', { class: 'secbot-feed-card' });
    const cardTag = el('span', { class: 'secbot-feed-tag' });
    const cardTitle = el('h4', { class: 'secbot-feed-title' });
    const cardDetail = el('p', { class: 'secbot-feed-detail' });
    const cardLink = el('a', { class: 'secbot-feed-link', target: '_blank', rel: 'noopener noreferrer' });
    card.append(cardTag, cardTitle, cardDetail, cardLink);

    const foot = el('div', { class: 'secbot-panel-foot' });
    const nextItemBtn = el('button', { type: 'button', class: 'secbot-mini-btn' }, 'Next Brief →');
    const fxBtn = el('button', { type: 'button', class: 'secbot-mini-btn', 'aria-pressed': 'false' }, 'Sparkles');
    foot.append(nextItemBtn, fxBtn);

    const festRow = el('div', { class: 'secbot-fest-row', 'aria-label': 'Preview festival theme' });
    const previewList = [
        FESTIVALS.find((f) => f.id === 'christmas'),
        FESTIVALS.find((f) => f.id === 'newyear'),
        FESTIVALS.find((f) => f.id === 'holi'),
        FESTIVALS.find((f) => f.id === 'diwali'),
        DEFAULT_MODE
    ].filter(Boolean);

    const previewBtns = previewList.map((f) => {
        const b = el('button', { type: 'button', class: 'secbot-fest-chip', 'data-fest': f.id }, f.label);
        b.addEventListener('click', () => applyFestival(f));
        festRow.appendChild(b);
        return b;
    });

    panel.append(panelHead, tabs, card, foot, festRow);
    root.appendChild(panel);

    // Mascot trigger button
    const botBtn = el('button', { type: 'button', class: 'secbot-trigger', 'aria-expanded': 'false', 'aria-label': 'Open SecBot briefing' });
    let mascotSvg = buildMascotSvg(currentFest.id);
    botBtn.appendChild(mascotSvg);
    root.appendChild(botBtn);

    document.body.appendChild(root);

    const renderFeed = () => {
        tabButtons.forEach((b) => {
            const isActive = b.getAttribute('data-tab') === activeTab;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-selected', String(isActive));
        });
        const list = FEEDS[activeTab];
        const item = list[feedIdx[activeTab] % list.length];
        cardTag.textContent = item.tag;
        cardTitle.textContent = item.title;
        cardDetail.textContent = item.detail;
        if (item.url) {
            cardLink.hidden = false;
            cardLink.href = item.url;
            if (item.url.startsWith('http')) {
                cardLink.target = '_blank';
                cardLink.rel = 'noopener noreferrer';
            } else {
                cardLink.removeAttribute('target');
                cardLink.removeAttribute('rel');
            }
            cardLink.textContent = `${item.cta} ↗`;
        } else {
            cardLink.hidden = true;
        }
    };

    const setSparkles = (on) => {
        fxBtn.setAttribute('aria-pressed', String(on));
        if (snowLayer) {
            snowLayer.remove();
            snowLayer = null;
        }
        if (on) {
            snowLayer = el('div', { class: 'festive-layer', 'aria-hidden': 'true' });
            const glyphs = currentFest.glyphs || ['✦', '·'];
            for (let i = 0; i < 18; i += 1) {
                const f = el('span', { class: 'festive-flake' }, glyphs[i % glyphs.length]);
                f.style.left = `${(i * 5.6 + (i % 3) * 1.8) % 98}%`;
                f.style.animationDuration = `${8 + (i % 6) * 2.1}s`;
                f.style.animationDelay = `-${(i % 7) * 1.3}s`;
                f.style.color = i % 2 === 0 ? currentFest.accent : 'rgba(255,255,255,0.78)';
                snowLayer.appendChild(f);
            }
            document.body.appendChild(snowLayer);
        }
    };

    const applyFestival = (fest) => {
        currentFest = fest;
        root.style.setProperty('--secbot-accent', fest.accent);
        festBadge.textContent = fest.badge;
        bubble.textContent = fest.greeting;
        const nextSvg = buildMascotSvg(fest.id);
        botBtn.replaceChild(nextSvg, mascotSvg);
        mascotSvg = nextSvg;
        previewBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-fest') === fest.id));
        if (fxBtn.getAttribute('aria-pressed') === 'true') setSparkles(true);
    };

    const togglePanel = (open) => {
        panel.hidden = !open;
        botBtn.setAttribute('aria-expanded', String(open));
        bubble.hidden = open;
        if (open) renderFeed();
    };

    botBtn.addEventListener('click', () => togglePanel(panel.hidden));
    bubble.addEventListener('click', () => togglePanel(true));
    closeBtn.addEventListener('click', () => togglePanel(false));

    tabButtons.forEach((b) => {
        b.addEventListener('click', () => {
            activeTab = b.getAttribute('data-tab');
            renderFeed();
        });
    });

    nextItemBtn.addEventListener('click', () => {
        feedIdx[activeTab] = (feedIdx[activeTab] + 1) % FEEDS[activeTab].length;
        renderFeed();
    });

    fxBtn.addEventListener('click', () => {
        setSparkles(fxBtn.getAttribute('aria-pressed') !== 'true');
    });

    // Subtle roaming patrol along the bottom edge (pauses when panel is open or user prefers reduced motion)
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let patrolPos = 0;
    let patrolDir = 1;
    if (!reduceMotion) {
        setInterval(() => {
            if (!panel.hidden || window.innerWidth < 700) {
                root.style.setProperty('--secbot-roam-x', '0px');
                return;
            }
            patrolPos += patrolDir * 44;
            if (patrolPos > 200 || patrolPos < -20) patrolDir *= -1;
            root.style.setProperty('--secbot-roam-x', `${-Math.max(0, patrolPos)}px`);
        }, 4200);
    }

    // Rotate speech bubble gently every 11s when collapsed
    const bubbleLines = [
        currentFest.greeting,
        'Tap me for trending threats & 0-day alerts!',
        'Ask me what is new in AI & models today.',
        'Fun fact: I enforce zero inline scripts!'
    ];
    let bIdx = 0;
    setInterval(() => {
        if (!panel.hidden) return;
        bIdx = (bIdx + 1) % bubbleLines.length;
        bubble.textContent = bIdx === 0 ? currentFest.greeting : bubbleLines[bIdx];
    }, 11000);

    // Highlight active festival chip on init
    previewBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-fest') === currentFest.id));
    renderFeed();
})();
