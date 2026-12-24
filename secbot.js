/* ==========================================================================
   SecBot v2 — Auto-Adapting Security Shield Mascot, Official Advisories & Game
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

    // Automatic date-driven festival calendar (no manual picker)
    const FESTIVALS = [
        {
            id: 'christmas',
            badge: '🎅 Christmas Watch',
            accent: '#f87171',
            greeting: 'Merry Christmas! Let it snow — zero public buckets & strict CSP.',
            autoFx: true,
            glyphs: ['❄', '❅', '·', '✦'],
            match: (y, m, d) => m === 12 && d >= 20 && d <= 27
        },
        {
            id: 'newyear',
            badge: '🎉 New Year Edition',
            accent: '#c084fc',
            greeting: 'Happy New Year! May your uptime hit 99.99% and CVEs stay zero.',
            autoFx: true,
            glyphs: ['✦', '★', '·', '✧'],
            match: (y, m, d) => (m === 12 && d >= 28) || (m === 1 && d <= 3)
        },
        {
            id: 'sankranti',
            badge: '🪁 Makar Sankranti',
            accent: '#fbbf24',
            greeting: 'Happy Makar Sankranti & Pongal! Fly high with tight egress rules.',
            autoFx: false,
            glyphs: ['◆', '✦', '·'],
            match: (y, m, d) => m === 1 && d >= 13 && d <= 16
        },
        {
            id: 'republic',
            badge: '🇮🇳 Republic Day',
            accent: '#fb923c',
            greeting: 'Happy Republic Day! Resilient systems & Zero-Trust by design.',
            autoFx: false,
            glyphs: ['●', '✦', '·'],
            match: (y, m, d) => m === 1 && d >= 25 && d <= 27
        },
        {
            id: 'holi',
            badge: '🎨 Holi Edition',
            accent: '#f472b6',
            greeting: 'Happy Holi! Splash color on the UI, keep CSP crystal strict.',
            autoFx: true,
            glyphs: ['●', '✦', '◉', '·'],
            match: (y, m, d) =>
                (y === 2026 && m === 3 && d >= 3 && d <= 5) ||
                (y === 2027 && m === 3 && d >= 21 && d <= 23) ||
                (y === 2028 && m === 3 && d >= 10 && d <= 12)
        },
        {
            id: 'independence',
            badge: '🇮🇳 Independence Day',
            accent: '#4ade80',
            greeting: 'Happy Independence Day! Freedom from static keys & legacy VPNs.',
            autoFx: false,
            glyphs: ['●', '✦', '·'],
            match: (y, m, d) => m === 8 && d >= 14 && d <= 16
        },
        {
            id: 'ganesh',
            badge: '🪔 Ganesh Chaturthi',
            accent: '#fb923c',
            greeting: 'Ganpati Bappa Morya! Clearing obstacles, bugs & misconfigs.',
            autoFx: false,
            glyphs: ['✦', '·', '✧'],
            match: (y, m, d) =>
                (y === 2026 && m === 9 && d >= 13 && d <= 24) ||
                (y === 2027 && m === 9 && d >= 3 && d <= 14)
        },
        {
            id: 'dussehra',
            badge: '🏹 Navratri / Dussehra',
            accent: '#fbbf24',
            greeting: 'Happy Dussehra! Victory of least privilege over IAM * chaos.',
            autoFx: false,
            glyphs: ['✦', '★', '·'],
            match: (y, m, d) =>
                (y === 2026 && m === 10 && d >= 18 && d <= 22) ||
                (y === 2027 && m === 10 && d >= 7 && d <= 11)
        },
        {
            id: 'diwali',
            badge: '🪔 Diwali Edition',
            accent: '#facc15',
            greeting: 'Happy Diwali! Bright lights, clean logs & zero dark-web leaks.',
            autoFx: true,
            glyphs: ['✦', '✧', '·', '★'],
            match: (y, m, d) =>
                (y === 2026 && m === 11 && d >= 6 && d <= 11) ||
                (y === 2027 && m === 10 && d >= 27 && d <= 31) ||
                (y === 2028 && m === 10 && d >= 15 && d <= 19)
        }
    ];

    const DEFAULT_MODE = {
        id: 'default',
        badge: '🛡️ Zero-Trust SecBot',
        accent: '#60a5fa',
        greeting: 'Shields up! Tap me for CERT-In, CISA, Hacker News & AI briefs.',
        autoFx: false,
        glyphs: ['✦', '·']
    };

    const detectFestival = () => {
        const now = new Date();
        const y = now.getFullYear();
        const m = now.getMonth() + 1;
        const d = now.getDate();
        return FESTIVALS.find((f) => f.match(y, m, d)) || DEFAULT_MODE;
    };

    // Official advisories, reputed security newsletters & AI feeds
    const FEEDS = {
        threats: [
            {
                tag: 'OFFICIAL · INDIA',
                title: 'CERT-In Advisories & Vulnerability Notes',
                detail: 'India\'s national cyber emergency response team publishes critical advisories, CVEs & incident guidance.',
                url: 'https://www.cert-in.org.in/',
                cta: 'Open CERT-In'
            },
            {
                tag: 'OFFICIAL · US',
                title: 'CISA Known Exploited Vulnerabilities',
                detail: 'Live authoritative catalog of actively exploited zero-days and edge/VPN flaws requiring urgent patching.',
                url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
                cta: 'Check CISA KEV'
            },
            {
                tag: 'THREAT INTEL',
                title: 'The Hacker News — Breaches & 0-Days',
                detail: 'Daily coverage of active ransomware campaigns, cloud breaches, malware, and enterprise zero-days.',
                url: 'https://thehackernews.com/',
                cta: 'Read The Hacker News'
            },
            {
                tag: 'NEWSLETTER',
                title: 'tl;dr sec — Curated AppSec & CloudSec',
                detail: 'Clint Gibler\'s high-signal weekly newsletter covering AppSec, supply-chain security, and AI defense.',
                url: 'https://tldrsec.com/',
                cta: 'Visit tl;dr sec'
            },
            {
                tag: 'INVESTIGATION',
                title: 'Krebs on Security & BleepingComputer',
                detail: 'In-depth cybercrime investigations, breach breakdowns, and rapid-response security news.',
                url: 'https://krebsonsecurity.com/',
                cta: 'Krebs on Security'
            },
            {
                tag: 'SOC / BLUE TEAM',
                title: 'SANS Internet Storm Center (ISC)',
                detail: 'Daily threat diaries, honeypot telemetry, and analyst write-ups from the global SOC community.',
                url: 'https://isc.sans.edu/',
                cta: 'Open SANS ISC'
            },
            {
                tag: 'ON-SITE BRIEF',
                title: 'Automated Daily Security News Workflow',
                detail: 'Blueprint of my scheduled Gemini agent workflow that aggregates high-signal cyber news every morning.',
                url: 'sparks/daily-news.html',
                cta: 'Daily Security Brief'
            }
        ],
        ai: [
            {
                tag: 'TECH COMMUNITY',
                title: 'Hacker News (Y Combinator)',
                detail: 'Top engineering & AI discussions covering new model launches, CVEs, infra outages, and security research.',
                url: 'https://news.ycombinator.com/',
                cta: 'Open Hacker News'
            },
            {
                tag: 'GOOGLE AI',
                title: 'Google AI Blog — Gemini & Models',
                detail: 'Official announcements on Gemini releases, multimodal capabilities, and developer agent tooling.',
                url: 'https://blog.google/technology/ai/',
                cta: 'Google AI Blog'
            },
            {
                tag: 'FRONTIER LAB',
                title: 'OpenAI News & Model Updates',
                detail: 'Release notes on reasoning models, API safety controls, and production agentic workflows.',
                url: 'https://openai.com/news/',
                cta: 'OpenAI News'
            },
            {
                tag: 'NEWSLETTER',
                title: 'BleepingComputer — AI & Cyber Coverage',
                detail: 'Tracking AI-assisted phishing, LLM prompt injection flaws, and emerging defender tooling.',
                url: 'https://www.bleepingcomputer.com/',
                cta: 'BleepingComputer'
            },
            {
                tag: 'ON-SITE PLAYBOOK',
                title: 'AI Strategy & Gemini Agent Library',
                detail: 'Practical Zero-Trust patterns for securing tool-using agents, MCP integrations, and prompt boundaries.',
                url: 'strategic-playbook.html',
                cta: 'Open Playbook'
            }
        ],
        quips: [
            { tag: 'DNS LAW', title: "It's never DNS.", detail: "There's no way it's DNS. Spoiler alert: it was DNS." },
            { tag: 'IAM WISDOM', title: 'Temporary Admin Access', detail: 'Nothing in cloud engineering is more permanent than a "temporary" wildcard IAM policy.' },
            { tag: 'APPSEC', title: 'Zero Inline Scripts', detail: 'Adding unsafe-inline to fix one button is like removing the front door because you lost your keys.' },
            { tag: 'GRC', title: 'Audit Season', detail: 'Santa makes a list and checks it twice — basically an ISO 27001 Stage-2 audit with cookies.' },
            { tag: 'ZERO-DAY', title: 'Friday Deploys', detail: 'Patch early, keep backups offline, and never push IAM changes right before dinner.' }
        ]
    };

    const QUIZ_BANK = [
        { q: 'Which GCP feature replaces long-lived service account JSON keys in GitHub Actions?', opts: ['Workload Identity Federation', 'Public IAM allUsers', 'Hardcoded .env files', 'SSH password auth'], a: 0, exp: 'WIF issues short-lived federated tokens with zero static keys to leak.' },
        { q: 'A bucket holds private invoices. Which combination locks it down best?', opts: ['Public Access Prevention + UBLA', 'Make bucket listing public', 'Security by obscurity URL', 'HTTP-only signed links'], a: 0, exp: 'PAP blocks accidental public grants and UBLA enforces consistent IAM.' },
        { q: 'Which header stops clickjacking by forbidding iframe embedding?', opts: ['X-Frame-Options: DENY', 'Access-Control-Allow-Origin', 'Cache-Control: public', 'Accept-Encoding: gzip'], a: 0, exp: 'X-Frame-Options: DENY (and CSP frame-ancestors \'none\') blocks framing.' },
        { q: 'What is India\'s national agency for cyber incident advisories & CVEs?', opts: ['CERT-In', 'ISO-9001', 'ICANN', 'IANA'], a: 0, exp: 'CERT-In (cert-in.org.in) publishes official Indian security advisories.' },
        { q: 'Which MFA method best resists Adversary-in-the-Middle (AiTM) phishing?', opts: ['FIDO2 / Passkeys', 'SMS OTP codes', 'Security questions', 'Email magic links'], a: 0, exp: 'FIDO2 binds authentication cryptographically to the exact domain origin.' },
        { q: 'Why keep script-src \'self\' instead of adding \'unsafe-inline\'?', opts: ['Blocks injected XSS scripts', 'Makes CSS load faster', 'Disables HTTPS redirects', 'Allows any third-party CDN'], a: 0, exp: 'Strict CSP blocks attacker-injected inline <script> payloads.' },
        { q: 'Which Cloudflare SSL/TLS mode validates the origin certificate end-to-end?', opts: ['Full (strict)', 'Flexible', 'Off', 'HTTP only'], a: 0, exp: 'Full (strict) encrypts edge-to-origin AND verifies a trusted certificate.' },
        { q: 'In AI agent security, how should you treat LLM tool outputs?', opts: ['As untrusted input', 'As pre-approved SQL', 'As admin shell commands', 'As always-safe JSON'], a: 0, exp: 'Prompt injection can steer outputs — always validate and enforce least privilege.' },
        { q: 'What does RFC 9116 standardize?', opts: ['/.well-known/security.txt', 'HTTP/3 congestion control', 'OAuth 2.1 refresh tokens', 'DNSSEC key rotation'], a: 0, exp: 'RFC 9116 defines a standard plain-text contact file for security researchers.' },
        { q: 'Which supply-chain habit prevents a compromised action tag from sneaking into CI?', opts: ['Pin Actions to commit SHAs', 'Use @main everywhere', 'Disable PR checks', 'Skip lockfiles'], a: 0, exp: 'Full commit SHAs are immutable, unlike mutable version tags.' }
    ];

    const shuffle = (arr) => {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };

    const currentFest = detectFestival();
    let activeTab = 'threats';
    let feedIdx = { threats: 0, ai: 0, quips: 0 };
    let snowLayer = null;
    let patchedCount = 0;
    let quizDeck = shuffle(QUIZ_BANK);
    let quizPos = 0;
    let quizScore = 0;
    let quizStreak = 0;
    let quizAnswered = false;

    // Upgraded Shield-Bot Security Logo SVG
    const buildMascotSvg = (festId) => {
        const s = svgEl('svg', { viewBox: '0 0 84 86', width: '58', height: '60', 'aria-hidden': 'true', class: 'secbot-svg' });

        // Soft glow ring behind shield
        s.appendChild(svgEl('circle', { cx: '42', cy: '44', r: '30', fill: currentFest.accent, opacity: '0.14', class: 'secbot-halo' }));

        // Outer security shield chassis
        s.appendChild(svgEl('path', {
            d: 'M42 14 L68 24 V44 C68 60 56.5 70.5 42 76 C27.5 70.5 16 60 16 44 V24 Z',
            fill: '#0f141e',
            stroke: currentFest.accent,
            'stroke-width': '2.8',
            'stroke-linejoin': 'round'
        }));

        // Inner bevel rim
        s.appendChild(svgEl('path', {
            d: 'M42 19 L63 27 V43.5 C63 56.5 53.5 65.2 42 70 C30.5 65.2 21 56.5 21 43.5 V27 Z',
            fill: '#161e2e',
            stroke: 'rgba(255,255,255,0.12)',
            'stroke-width': '1'
        }));

        // Cute cyber-visor screen
        s.appendChild(svgEl('rect', { x: '26', y: '34', width: '32', height: '16', rx: '8', fill: '#070a10', stroke: 'rgba(125,211,252,0.28)', 'stroke-width': '1' }));

        // Blinking glowing visor eyes + friendly smile
        s.appendChild(svgEl('rect', { x: '32', y: '39', width: '6', height: '5.5', rx: '2.8', fill: '#7dd3fc', class: 'secbot-eye' }));
        s.appendChild(svgEl('rect', { x: '46', y: '39', width: '6', height: '5.5', rx: '2.8', fill: '#7dd3fc', class: 'secbot-eye' }));

        // Core keyhole / verified lock emblem below visor
        s.appendChild(svgEl('circle', { cx: '42', cy: '57.5', r: '3.2', fill: currentFest.accent }));
        s.appendChild(svgEl('path', { d: 'M40.3 59.5 L42 65 L43.7 59.5 Z', fill: currentFest.accent }));

        // Automatic festival accessory
        if (festId === 'christmas') {
            s.appendChild(svgEl('path', { d: 'M24 23 Q43 2 64 21 Z', fill: '#dc2626' }));
            s.appendChild(svgEl('rect', { x: '21', y: '19.5', width: '42', height: '6', rx: '3', fill: '#f8fafc' }));
            s.appendChild(svgEl('circle', { cx: '65', cy: '20', r: '4.2', fill: '#f8fafc' }));
        } else if (festId === 'newyear') {
            s.appendChild(svgEl('path', { d: 'M29 22 L42 3 L55 22 Z', fill: '#9333ea' }));
            s.appendChild(svgEl('path', { d: 'M33 16 H51 M36 10 H48', stroke: '#facc15', 'stroke-width': '2', 'stroke-linecap': 'round' }));
            s.appendChild(svgEl('circle', { cx: '42', cy: '3', r: '3.5', fill: '#facc15' }));
        } else if (festId === 'diwali' || festId === 'ganesh' || festId === 'dussehra') {
            s.appendChild(svgEl('path', { d: 'M42 2 C45.5 8 45.5 12 42 14.5 C38.5 12 38.5 8 42 2 Z', fill: '#facc15' }));
            s.appendChild(svgEl('circle', { cx: '42', cy: '25.5', r: '2.2', fill: '#fb923c' }));
        } else if (festId === 'republic' || festId === 'independence') {
            s.appendChild(svgEl('rect', { x: '25', y: '19', width: '34', height: '2.4', rx: '1.2', fill: '#ff9933' }));
            s.appendChild(svgEl('rect', { x: '25', y: '21.4', width: '34', height: '2.2', rx: '1', fill: '#ffffff' }));
            s.appendChild(svgEl('rect', { x: '25', y: '23.6', width: '34', height: '2.4', rx: '1.2', fill: '#138808' }));
        } else if (festId === 'holi') {
            s.appendChild(svgEl('circle', { cx: '27', cy: '22', r: '3', fill: '#ec4899' }));
            s.appendChild(svgEl('circle', { cx: '37', cy: '19', r: '2.7', fill: '#facc15' }));
            s.appendChild(svgEl('circle', { cx: '47', cy: '19', r: '2.9', fill: '#22c55e' }));
            s.appendChild(svgEl('circle', { cx: '57', cy: '22', r: '2.7', fill: '#38bdf8' }));
        } else if (festId === 'sankranti') {
            s.appendChild(svgEl('polygon', { points: '42,2 51,10.5 42,19 33,10.5', fill: '#f59e0b', stroke: '#fef08a', 'stroke-width': '1.2' }));
        } else {
            // Classic radar dot crest
            s.appendChild(svgEl('circle', { cx: '42', cy: '10', r: '3.2', fill: currentFest.accent, class: 'secbot-antenna-dot' }));
        }

        return s;
    };

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = el('aside', { id: 'secbot-root', class: 'secbot-root', 'aria-label': 'Interactive SecBot assistant' });
    root.style.setProperty('--secbot-accent', currentFest.accent);

    const bubble = el('button', { type: 'button', class: 'secbot-bubble' }, currentFest.greeting);
    root.appendChild(bubble);

    const panel = el('section', { class: 'secbot-panel', 'aria-live': 'polite', hidden: '' });

    const panelHead = el('div', { class: 'secbot-panel-head' });
    const festBadge = el('span', { class: 'secbot-fest-badge' }, currentFest.badge);
    const patchScore = el('span', { class: 'secbot-patch-pill', id: 'secbot-patch-count' }, 'Patched: 0');
    const closeBtn = el('button', { type: 'button', class: 'secbot-icon-btn', 'aria-label': 'Close SecBot panel' }, '×');
    const headRight = el('div', { class: 'secbot-head-right' });
    headRight.append(patchScore, closeBtn);
    panelHead.append(festBadge, headRight);

    const tabs = el('div', { class: 'secbot-tabs secbot-tabs-4', role: 'tablist' });
    const tabButtons = [
        { id: 'threats', label: 'Threats' },
        { id: 'ai', label: 'AI & HN' },
        { id: 'quiz', label: 'Quiz' },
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
    const quizBox = el('div', { class: 'secbot-quiz-box', hidden: '' });
    card.append(cardTag, cardTitle, cardDetail, quizBox, cardLink);

    // Quick-access official advisory chips
    const sourceRow = el('div', { class: 'secbot-source-row', 'aria-label': 'Official security sources' });
    [
        { label: 'CERT-In', href: 'https://www.cert-in.org.in/' },
        { label: 'CISA KEV', href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
        { label: 'THN', href: 'https://thehackernews.com/' },
        { label: 'HN', href: 'https://news.ycombinator.com/' },
        { label: 'tl;dr sec', href: 'https://tldrsec.com/' }
    ].forEach((src) => {
        sourceRow.appendChild(el('a', {
            class: 'secbot-source-chip',
            href: src.href,
            target: '_blank',
            rel: 'noopener noreferrer'
        }, `${src.label} ↗`));
    });

    const foot = el('div', { class: 'secbot-panel-foot' });
    const nextItemBtn = el('button', { type: 'button', class: 'secbot-mini-btn' }, 'Next Brief →');
    const fxBtn = el('button', { type: 'button', class: 'secbot-mini-btn', 'aria-pressed': 'false' }, currentFest.id === 'christmas' ? '❄ Let it Snow' : '✦ Sparkles');
    foot.append(nextItemBtn, fxBtn);

    panel.append(panelHead, tabs, card, sourceRow, foot);
    root.appendChild(panel);

    const botBtn = el('button', { type: 'button', class: 'secbot-trigger', 'aria-expanded': 'false', 'aria-label': 'Open SecBot briefing' });
    botBtn.appendChild(buildMascotSvg(currentFest.id));
    root.appendChild(botBtn);

    document.body.appendChild(root);

    const renderQuiz = () => {
        const item = quizDeck[quizPos % quizDeck.length];
        cardTag.textContent = `MCQ ${(quizPos % quizDeck.length) + 1}/${quizDeck.length} · Score ${quizScore} · Streak ${quizStreak}🔥`;
        cardTitle.textContent = item.q;
        cardDetail.textContent = '';
        cardLink.hidden = true;
        quizBox.hidden = false;
        quizBox.textContent = '';
        quizAnswered = false;
        nextItemBtn.textContent = 'Next Question →';

        const indexedOpts = shuffle(item.opts.map((label, idx) => ({ label, isRight: idx === item.a })));
        indexedOpts.forEach((opt) => {
            const btn = el('button', { type: 'button', class: 'secbot-quiz-opt' }, opt.label);
            btn.addEventListener('click', () => {
                if (quizAnswered) return;
                quizAnswered = true;
                quizBox.querySelectorAll('button').forEach((b, i) => {
                    b.disabled = true;
                    if (indexedOpts[i].isRight) b.classList.add('is-correct');
                    else if (b === btn) b.classList.add('is-wrong');
                });
                if (opt.isRight) {
                    quizScore += 1;
                    quizStreak += 1;
                    cardDetail.textContent = `✓ ${item.exp}`;
                } else {
                    quizStreak = 0;
                    cardDetail.textContent = `✗ ${item.exp}`;
                }
                cardTag.textContent = `MCQ ${(quizPos % quizDeck.length) + 1}/${quizDeck.length} · Score ${quizScore} · Streak ${quizStreak}🔥`;
            });
            quizBox.appendChild(btn);
        });
    };

    const renderFeed = () => {
        tabButtons.forEach((b) => {
            const isActive = b.getAttribute('data-tab') === activeTab;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-selected', String(isActive));
        });
        if (activeTab === 'quiz') {
            renderQuiz();
            return;
        }
        quizBox.hidden = true;
        nextItemBtn.textContent = 'Next Brief →';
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

    const setFx = (on) => {
        fxBtn.setAttribute('aria-pressed', String(on));
        if (snowLayer) {
            snowLayer.remove();
            snowLayer = null;
        }
        if (on && !reduceMotion) {
            snowLayer = el('div', { class: 'festive-layer', 'aria-hidden': 'true' });
            const glyphs = currentFest.glyphs || ['✦', '·'];
            for (let i = 0; i < 22; i += 1) {
                const f = el('span', { class: 'festive-flake' }, glyphs[i % glyphs.length]);
                f.style.left = `${(i * 4.7 + (i % 3) * 1.6) % 98}%`;
                f.style.animationDuration = `${7.5 + (i % 6) * 2}s`;
                f.style.animationDelay = `-${(i % 7) * 1.2}s`;
                f.style.color = i % 3 === 0 ? currentFest.accent : 'rgba(255,255,255,0.82)';
                snowLayer.appendChild(f);
            }
            document.body.appendChild(snowLayer);
        }
    };

    // Quick burst celebration when patching a bug or toggling snow
    const spawnBurst = (x, y) => {
        if (reduceMotion) return;
        const burst = el('div', { class: 'secbot-burst', 'aria-hidden': 'true' });
        burst.style.left = `${x}px`;
        burst.style.top = `${y}px`;
        burst.textContent = '+1 Patched ✓';
        document.body.appendChild(burst);
        setTimeout(() => burst.remove(), 950);
    };

    // Playful clickable bug/phish target that occasionally pops in along the bottom-left
    if (!reduceMotion) {
        const spawnBug = () => {
            if (document.querySelector('.secbot-bug')) return;
            const bug = el('button', {
                type: 'button',
                class: 'secbot-bug',
                'aria-label': 'Patch stray bug for points',
                title: 'Tap to patch!'
            }, Math.random() > 0.5 ? '🐛' : '🎣');
            bug.style.left = `${14 + Math.floor(Math.random() * 140)}px`;
            bug.addEventListener('click', (e) => {
                patchedCount += 1;
                patchScore.textContent = `Patched: ${patchedCount}`;
                bubble.textContent = `Nice catch! ${patchedCount} threat${patchedCount === 1 ? '' : 's'} patched.`;
                spawnBurst(e.clientX, e.clientY);
                bug.remove();
                if (/^(www\.)?chinmaydhok\.com$/.test(window.location.hostname)) {
                    try {
                        fetch('https://analytics.chinmaydhok.com/event', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                event_type: 'secbot_patch',
                                path: window.location.pathname || '/',
                                device: window.innerWidth <= 860 ? 'mobile' : 'desktop',
                                referrer: document.referrer || ''
                            }),
                            keepalive: true
                        }).catch(() => {});
                    } catch {}
                }
            });
            document.body.appendChild(bug);
            setTimeout(() => bug.remove(), 8500);
        };
        setTimeout(spawnBug, 6500);
        setInterval(spawnBug, 22000);
    }

    const togglePanel = (open) => {
        panel.hidden = !open;
        botBtn.setAttribute('aria-expanded', String(open));
        bubble.hidden = open;
        if (open) renderFeed();
    };

    botBtn.addEventListener('click', () => {
        botBtn.classList.remove('is-popping');
        void botBtn.offsetWidth;
        botBtn.classList.add('is-popping');
        togglePanel(panel.hidden);
    });
    bubble.addEventListener('click', () => togglePanel(true));
    closeBtn.addEventListener('click', () => togglePanel(false));

    tabButtons.forEach((b) => {
        b.addEventListener('click', () => {
            activeTab = b.getAttribute('data-tab');
            renderFeed();
        });
    });

    nextItemBtn.addEventListener('click', () => {
        if (activeTab === 'quiz') {
            quizPos += 1;
            if (quizPos % quizDeck.length === 0) quizDeck = shuffle(QUIZ_BANK);
            renderQuiz();
            return;
        }
        feedIdx[activeTab] = (feedIdx[activeTab] + 1) % FEEDS[activeTab].length;
        renderFeed();
    });

    fxBtn.addEventListener('click', () => {
        setFx(fxBtn.getAttribute('aria-pressed') !== 'true');
    });

    // Subtle roaming patrol along the bottom edge (pauses when panel is open or on narrow screens)
    let patrolPos = 0;
    let patrolDir = 1;
    if (!reduceMotion) {
        setInterval(() => {
            if (!panel.hidden || window.innerWidth < 700) {
                root.style.setProperty('--secbot-roam-x', '0px');
                return;
            }
            patrolPos += patrolDir * 48;
            if (patrolPos > 220 || patrolPos < -20) patrolDir *= -1;
            root.style.setProperty('--secbot-roam-x', `${-Math.max(0, patrolPos)}px`);
        }, 4200);
    }

    // Rotate speech bubble gently every 11s when collapsed
    const bubbleLines = [
        currentFest.greeting,
        'Tap me for CERT-In, CISA KEV & THN alerts!',
        'Catch the stray 🐛 or 🎣 to patch it!',
        'Hacker News + AI model updates inside.'
    ];
    let bIdx = 0;
    setInterval(() => {
        if (!panel.hidden) return;
        bIdx = (bIdx + 1) % bubbleLines.length;
        bubble.textContent = bIdx === 0 ? currentFest.greeting : bubbleLines[bIdx];
    }, 11000);

    // Lift SecBot clear of the footer QR code when footer enters the viewport
    const pageFooter = document.querySelector('footer');
    if (pageFooter && 'IntersectionObserver' in window) {
        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                root.classList.toggle('is-near-footer', entry.isIntersecting);
            });
        }, { threshold: 0.05 });
        footerObs.observe(pageFooter);
    }

    // Load auto-refreshed same-origin live threat & AI feed (secbot-feed.json)
    fetch('secbot-feed.json', { cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : null))
        .then((live) => {
            if (!live || typeof live !== 'object') return;
            const validItem = (x) => x && typeof x.tag === 'string' && typeof x.title === 'string' && typeof x.detail === 'string';
            if (Array.isArray(live.threats)) {
                const freshThreats = live.threats.filter(validItem).slice(0, 6);
                if (freshThreats.length) {
                    const seen = new Set(freshThreats.map((i) => i.title));
                    FEEDS.threats = freshThreats.concat(FEEDS.threats.filter((i) => !seen.has(i.title)));
                }
            }
            if (Array.isArray(live.ai)) {
                const freshAi = live.ai.filter(validItem).slice(0, 4);
                if (freshAi.length) {
                    const seenAi = new Set(freshAi.map((i) => i.title));
                    FEEDS.ai = freshAi.concat(FEEDS.ai.filter((i) => !seenAi.has(i.title)));
                }
            }
            if (!panel.hidden && (activeTab === 'threats' || activeTab === 'ai')) {
                renderFeed();
            }
        })
        .catch(() => {});

    // Auto-start gentle ambient snow/sparkles on major festive days (Christmas, New Year, Holi, Diwali)
    if (currentFest.autoFx && !reduceMotion) setFx(true);
    renderFeed();
})();
