/* ==========================================================================
   SecBot v5.0 — Aegis Proactive Gemini Agent & Portfolio Security Buddy
   Strict CSP safe · Zero innerHTML · Zero /api calls on initial load
   ₹100/day backend guard + instant seamless local agent & JD Fit fallback
   ========================================================================== */
(() => {
    'use strict';

    if (document.getElementById('secbot-root')) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    const el = (tag, attrs = {}, text) => {
        const node = document.createElement(tag);
        Object.entries(attrs).forEach(([k, v]) => {
            if (v === undefined || v === null || v === false) return;
            if (k === 'class') node.className = v;
            else if (v === true) node.setAttribute(k, '');
            else node.setAttribute(k, String(v));
        });
        if (text !== undefined) node.textContent = text;
        return node;
    };

    const svgEl = (tag, attrs = {}) => {
        const node = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        return node;
    };

    // Expressive 3D-Shaded Animated Cyber-Bot Character ("Aegis")
    let headSeq = 0;
    const buildBuddySvg = ({ interactive = false, cls = 'secbot-buddy-svg' } = {}) => {
        headSeq += 1;
        const gradId = `sbHeadG${headSeq}`;
        const visorId = `sbVisorG${headSeq}`;
        const s = svgEl('svg', { viewBox: '0 0 72 72', fill: 'none', 'aria-hidden': 'true', class: cls });

        const defs = svgEl('defs');
        const headG = svgEl('linearGradient', { id: gradId, x1: '0', y1: '0', x2: '0', y2: '1' });
        headG.append(
            svgEl('stop', { offset: '0%', 'stop-color': 'var(--sb-head-top)' }),
            svgEl('stop', { offset: '100%', 'stop-color': 'var(--sb-head-bot)' })
        );
        const visorG = svgEl('linearGradient', { id: visorId, x1: '0', y1: '0', x2: '1', y2: '1' });
        visorG.append(
            svgEl('stop', { offset: '0%', 'stop-color': '#182235' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#090d14' })
        );
        defs.append(headG, visorG);
        s.appendChild(defs);

        if (interactive) {
            s.appendChild(svgEl('ellipse', {
                cx: '36', cy: '65', rx: '16', ry: '3.2',
                fill: '#000000', opacity: '0.28', class: 'secbot-ground-shadow'
            }));
        }

        const floatGroup = svgEl('g', { class: interactive ? 'secbot-body-float' : '' });
        if (interactive) {
            const hand = svgEl('g', { class: 'secbot-hand' });
            hand.appendChild(svgEl('rect', {
                x: '56', y: '37', width: '9', height: '12', rx: '4.5',
                fill: `url(#${gradId})`, stroke: 'var(--sb-head-rim)', 'stroke-width': '1.2'
            }));
            hand.appendChild(svgEl('circle', { cx: '58.5', cy: '41', r: '1.2', fill: 'var(--sb-primary)', opacity: '0.8' }));
            floatGroup.appendChild(hand);
        }

        floatGroup.appendChild(svgEl('line', {
            x1: '36', y1: '17', x2: '36', y2: '10',
            stroke: 'var(--sb-head-rim)', 'stroke-width': '2.4', 'stroke-linecap': 'round'
        }));
        floatGroup.appendChild(svgEl('circle', {
            cx: '36', cy: '8.5', r: '3.6',
            fill: 'var(--sb-live)', class: interactive ? 'secbot-antenna-tip' : ''
        }));

        floatGroup.appendChild(svgEl('rect', {
            x: '8.5', y: '31', width: '6', height: '13', rx: '3',
            fill: `url(#${gradId})`, stroke: 'var(--sb-head-rim)', 'stroke-width': '1.2'
        }));
        floatGroup.appendChild(svgEl('rect', {
            x: '57.5', y: '31', width: '6', height: '13', rx: '3',
            fill: `url(#${gradId})`, stroke: 'var(--sb-head-rim)', 'stroke-width': '1.2'
        }));

        floatGroup.appendChild(svgEl('rect', {
            x: '24', y: '52.5', width: '24', height: '7', rx: '3.5',
            fill: `url(#${gradId})`, stroke: 'var(--sb-head-rim)', 'stroke-width': '1.2'
        }));
        floatGroup.appendChild(svgEl('circle', { cx: '36', cy: '56', r: '1.8', fill: 'var(--sb-primary)' }));

        floatGroup.appendChild(svgEl('rect', {
            x: '13', y: '17', width: '46', height: '36.5', rx: '16.5',
            fill: `url(#${gradId})`, stroke: 'var(--sb-head-rim)', 'stroke-width': '1.4'
        }));
        floatGroup.appendChild(svgEl('path', {
            d: 'M24 21.5 Q36 18.2 48 21.5',
            stroke: '#ffffff', 'stroke-opacity': '0.45', 'stroke-width': '2', 'stroke-linecap': 'round'
        }));
        floatGroup.appendChild(svgEl('rect', {
            x: '19.5', y: '25.5', width: '33', height: '20', rx: '9',
            fill: `url(#${visorId})`, stroke: 'rgba(125,211,252,0.22)', 'stroke-width': '1'
        }));

        const eyesGroup = svgEl('g', { class: interactive ? 'secbot-eyes-group' : '' });
        eyesGroup.append(
            svgEl('rect', { x: '26.5', y: '31.5', width: '6.2', height: '8.5', rx: '3.1', fill: 'var(--sb-eye)', class: interactive ? 'secbot-eye-pill' : '' }),
            svgEl('rect', { x: '39.3', y: '31.5', width: '6.2', height: '8.5', rx: '3.1', fill: 'var(--sb-eye)', class: interactive ? 'secbot-eye-pill' : '' }),
            svgEl('circle', { cx: '28.5', cy: '33.8', r: '1.1', fill: '#e0f2fe', class: interactive ? 'secbot-eye-pill' : '' }),
            svgEl('circle', { cx: '41.3', cy: '33.8', r: '1.1', fill: '#e0f2fe', class: interactive ? 'secbot-eye-pill' : '' }),
            svgEl('path', { d: 'M25.6 36.8 Q29.6 31.2 33.4 36.8', stroke: '#7dd3fc', 'stroke-width': '2.6', 'stroke-linecap': 'round', class: 'secbot-eye-happy' }),
            svgEl('path', { d: 'M38.6 36.8 Q42.4 31.2 46.2 36.8', stroke: '#7dd3fc', 'stroke-width': '2.6', 'stroke-linecap': 'round', class: 'secbot-eye-happy' })
        );
        floatGroup.appendChild(eyesGroup);
        s.appendChild(floatGroup);
        return { svg: s, eyesGroup };
    };

    const buildCloseIcon = () => {
        const s = svgEl('svg', { viewBox: '0 0 24 24', width: 15, height: 15, fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'aria-hidden': 'true' });
        s.appendChild(svgEl('path', { d: 'M6 6l12 12M18 6 6 18' }));
        return s;
    };

    const buildResetIcon = () => {
        const s = svgEl('svg', { viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
        s.appendChild(svgEl('path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }));
        s.appendChild(svgEl('path', { d: 'M3 3v5h5' }));
        return s;
    };

    const buildSendIcon = () => {
        const s = svgEl('svg', { viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': '2.1', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
        s.appendChild(svgEl('path', { d: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z' }));
        return s;
    };

    // Safe Markdown-lite Renderer (**bold**, `code`, bullet lists) — Zero innerHTML
    const appendFormattedInline = (parent, text) => {
        const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`)/g;
        let lastIdx = 0;
        let match;
        while ((match = tokenRe.exec(text)) !== null) {
            if (match.index > lastIdx) {
                parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
            }
            const tok = match[0];
            if (tok.startsWith('**') && tok.endsWith('**')) {
                parent.appendChild(el('strong', {}, tok.slice(2, -2)));
            } else if (tok.startsWith('`') && tok.endsWith('`')) {
                parent.appendChild(el('code', {}, tok.slice(1, -1)));
            }
            lastIdx = tokenRe.lastIndex;
        }
        if (lastIdx < text.length) {
            parent.appendChild(document.createTextNode(text.slice(lastIdx)));
        }
    };

    const appendFormattedLine = (bubble, line) => {
        const raw = String(line || '');
        const lines = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean);
        let currentList = null;
        lines.forEach((ln) => {
            if (/^[-•]\s+/.test(ln)) {
                if (!currentList) {
                    currentList = el('ul', { class: 'secbot-msg-list' });
                    bubble.appendChild(currentList);
                }
                const li = el('li');
                appendFormattedInline(li, ln.replace(/^[-•]\s+/, ''));
                currentList.appendChild(li);
            } else {
                currentList = null;
                const p = el('p');
                appendFormattedInline(p, ln);
                bubble.appendChild(p);
            }
        });
    };

    // ---------------- Knowledge Base & Proactive Local Agent ----------------
    const QUICK_PROMPTS = [
        'Recruiter 30s summary',
        '4 Security Pillars',
        'Free Student Labs',
        'Executive / CISO view',
        'For Family (Simple)',
        'Coolest AI builds'
    ];

    const LOCAL_ANSWERS = [
        {
            keys: ['recruiter', 'hiring', 'resume', 'cv', 'summary', 'who is', '30s', 'experience', 'job', 'background'],
            text: [
                'Chinmay Dhok is a **Senior Information Security Analyst at Osmos** (6+ yrs total, previously 3× promoted at **MAQ Software**, 2021–2025).',
                'He owns **CloudSec, AppSec/VAPT, CodeSec & GRC** — clean `ISO 27001:2022` & `SOC 2 Type II` audits, backed by **31 credentials** across Google, ISC2 & Microsoft.'
            ],
            actions: [
                { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' },
                { label: 'Jump to Timeline', kind: 'section', target: 'experience' },
                { label: 'Filter AI Certs', kind: 'cert', target: 'ai' }
            ],
            followUps: ['Match a Role / JD', 'See 4 Security Pillars']
        },
        {
            keys: ['family', 'parent', 'parents', 'marathi', 'simple', 'mom', 'dad', 'ghar', 'kutumb', 'non-tech', 'plain'],
            text: [
                'In simple words: Chinmay protects companies online — making sure hackers cannot break into their apps, keeping private customer data safe, and helping teams follow strong safety rules.',
                'There is also a warm **Marathi + English** page written specially for family!'
            ],
            actions: [{ label: 'Open Family Page (मराठी / EN)', kind: 'link', target: '/parents' }],
            followUps: ['Where does he work?', 'What are his hobbies?']
        },
        {
            keys: ['student', 'learn', 'course', 'free', 'lab', 'academy', 'isc2', 'study', 'cert', 'badge', 'microsoft', 'google skills', 'diamond'],
            text: [
                'He builds **free hands-on labs**: CyberSkills Academy (`113 hrs` of Cloud, OWASP, Terraform & SOC 2) and the ISC2 9-Cert Study Studio (`56 domains`, `137 Qs`, `5 labs`).',
                'Holds **31 credentials**: 22 Google Skills badges (**Diamond League · 17,489 pts**), ISC2 Candidate, and 8 Microsoft certs.'
            ],
            actions: [
                { label: 'CyberSkills Academy', kind: 'link', target: 'https://learning.chinmaydhok.com/' },
                { label: 'ISC2 Study Studio', kind: 'link', target: 'https://learning.chinmaydhok.com/isc2/' },
                { label: 'Show AI Certs', kind: 'cert', target: 'ai' }
            ],
            followUps: ['Show Cloud Certs', 'Coolest AI builds']
        },
        {
            keys: ['executive', 'ciso', 'official', 'leader', 'iso', 'soc 2', 'soc2', 'grc', 'compliance', 'audit', 'dpdpa', 'gdpr', 'playbook', 'governance'],
            text: [
                'Executive outcomes: **ISO 27001:2022** Stage-2 surveillance (`0 major NCs`), clean **SOC 2 Type II** report, `GDPR / CCPA / PDPA / DPDPA` alignment, and Discovery Engine **RAG RFP automation**.',
                'His Strategic Playbook details a 30/60/90-day governance operating model.'
            ],
            actions: [
                { label: 'Open GRC Pillar', kind: 'pillar', target: 'grc' },
                { label: 'Executive Playbook', kind: 'link', target: '/strategic-playbook' },
                { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' }
            ],
            followUps: ['Show CodeSec audits', '2026 Resume summary']
        },
        {
            keys: ['pillar', 'osmos', 'cloud', 'gcp', 'pam', 'terraform', 'wif', 'tailscale', 'appsec', 'vapt', 'codesec', 'burp', 'owasp', 'github', 'supply chain', 'interview'],
            text: [
                'End-to-end 4-pillar ownership at Osmos:',
                '- **CloudSec:** `GCP PAM` JIT as Terraform code, `WIF OIDC`, SCC reduction & Tailscale mesh.\n- **AppSec:** Web/Mobile/API VAPT, CVSS re-rating, `DMARC p=reject` + BIMI.\n- **CodeSec & GRC:** Org-wide repo audits (`0 active IOCs`), clean ISO/SOC 2 & AI governance.'
            ],
            actions: [
                { label: 'Inspect CloudSec', kind: 'pillar', target: 'cloud' },
                { label: 'Inspect AppSec', kind: 'pillar', target: 'app' },
                { label: 'Inspect CodeSec', kind: 'pillar', target: 'code' }
            ],
            followUps: ['VAPT AI Workflow', 'GRC & Compliance proof']
        },
        {
            keys: ['project', 'ai', 'peer', 'cool', 'build', 'ambilight', 'badminton', 'court', 'devflow', 'lakehouse', 'medallion', 'fun', 'hobby', 'hobbies'],
            text: [
                'Favorite builds: **CyberSkills Academy**, **Risk & Claims Medallion Lakehouse** (`PySpark` + `FastAPI`), **DevFlowBot** (email-to-PR Gemini agent), **Ambilight Macro Engine**, and **Court Notes v5.0** Badminton AI Coach.',
                'Off the keyboard: tech blogging, cloud communities, badminton, swimming & cooking!'
            ],
            actions: [
                { label: 'Filter AI Projects', kind: 'project', target: 'ai-data' },
                { label: 'Gemini Tasks', kind: 'link', target: '/gemini-spark' },
                { label: 'GitHub Profile', kind: 'link', target: 'https://github.com/chinmay-dhok' }
            ],
            followUps: ['Show Live Apps', 'How to contact Chinmay']
        },
        {
            keys: ['scam', 'upi', 'whatsapp', 'fraud', 'phishing', 'otp', 'deepfake', 'digital arrest', 'safety check', 'everyday', 'mom', 'dad', 'grandparent'],
            text: [
                '3 quick everyday safety rules to stay scam-free:',
                '- **UPI:** Never enter your PIN to *receive* money.\n- **WhatsApp & Email:** Turn on 2-Step Verification (6-digit PIN / Passkey).\n- **Scam Calls:** Real police never hold a "Digital Arrest" video call or ask for OTPs.',
                'Take the free, 100% private **90s Cyber Safety Check** for a personal Shield Score & 2-minute fix list!'
            ],
            actions: [
                { label: '90s Cyber Safety Check', kind: 'link', target: '/cyber-safety' },
                { label: 'Family Page (मराठी / EN)', kind: 'link', target: '/parents' }
            ],
            followUps: ['For Family (Simple)', '4 Security Pillars']
        },
        {
            keys: ['contact', 'email', 'reach', 'linkedin', 'hire', 'connect', 'call', 'message'],
            text: [
                'Best ways to reach Chinmay: email **chinmaydhok2013@gmail.com**, or connect on LinkedIn and GitHub.'
            ],
            actions: [
                { label: 'Email Chinmay', kind: 'link', target: 'mailto:chinmaydhok2013@gmail.com' },
                { label: 'LinkedIn', kind: 'link', target: 'https://linkedin.com/in/chinmaydhok' },
                { label: 'GitHub', kind: 'link', target: 'https://github.com/chinmay-dhok' }
            ],
            followUps: ['2026 Resume (PDF)', 'Match a Role / JD']
        }
    ];

    // Dedicated local Role / JD Fit analyzer (works instantly with zero API key)
    const analyzeRoleFitLocal = (raw) => {
        const q = raw.toLowerCase();
        const tracks = [
            { name: 'CloudSec', pillar: 'cloud', cert: 'cloud', kws: ['gcp', 'aws', 'azure', 'cloud', 'terraform', 'iac', 'iam', 'pam', 'zero trust', 'wif', 'oidc', 'kubernetes', 'network', 'tailscale'], proof: '`GCP PAM` JIT as Terraform code, `WIF OIDC`, SCC hardening & Entra/Azure networking' },
            { name: 'AppSec / VAPT', pillar: 'app', cert: 'secops', kws: ['appsec', 'vapt', 'pentest', 'burp', 'owasp', 'api', 'mobile', 'web', 'dmarc', 'cvss', 'vulnerability', 'product security'], proof: 'Web/Mobile/API VAPT, exploitability CVSS re-rating, `DMARC p=reject` + BIMI' },
            { name: 'CodeSec / DevSecOps', pillar: 'code', cert: 'secops', kws: ['devsecops', 'codesec', 'ci/cd', 'cicd', 'github', 'supply chain', 'sast', 'sca', 'cve', 'docker', 'devops', 'pipeline', 'repo', 'mcp'], proof: 'Org-wide repo audits (`0 active IOCs`), branch rulesets & GitLab→Azure DevOps migrations' },
            { name: 'GRC & Privacy', pillar: 'grc', cert: 'grc', kws: ['grc', 'iso', '27001', 'soc 2', 'soc2', 'compliance', 'audit', 'gdpr', 'dpdpa', 'ccpa', 'privacy', 'tprm', 'rfp', 'nist', 'risk', 'purview'], proof: 'Clean `ISO 27001:2022` (0 major NCs) & `SOC 2 Type II`, DPDPA/GDPR & RAG RFP engine' },
            { name: 'AI & Identity Sec', pillar: 'cloud', cert: 'ai', kws: ['ai', 'llm', 'gemini', 'agent', 'adk', 'model armor', 'rag', 'entra', 'identity', 'sc-300', 'pim', 'mfa', 'automation', 'python'], proof: '16 Google Agentic AI/ADK/Model Armor badges, `Entra ID Global Admin` & AI guardrails' }
        ];
        const hits = tracks
            .map((t) => ({ ...t, score: t.kws.reduce((acc, kw) => acc + (q.includes(kw) ? 1 : 0), 0) }))
            .filter((t) => t.score > 0)
            .sort((a, b) => b.score - a.score);

        if (!hits.length) {
            return {
                text: [
                    'Chinmay is strongest for **Senior InfoSec, CloudSec, AppSec/DevSecOps, GRC, and AI Security** roles.',
                    'Share a few keywords (e.g., `GCP`, `Terraform`, `VAPT`, `ISO 27001`, `SOC 2`, `Entra`, `AI`) for a tighter match!'
                ],
                actions: [
                    { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' },
                    { label: 'Jump to 4 Pillars', kind: 'section', target: 'capabilities' }
                ],
                followUps: ['Recruiter 30s summary', 'See 4 Security Pillars'],
                mood: 'focus'
            };
        }

        const top = hits.slice(0, 3);
        const matchPct = Math.min(96, 68 + top.reduce((s, h) => s + Math.min(h.score, 3) * 5, 0));
        return {
            text: [
                `**Strong Fit (~${matchPct}% keyword match)** across ${top.map((h) => h.name).join(', ')}:`,
                top.map((h) => `- **${h.name}:** ${h.proof}`).join('\n')
            ],
            actions: [
                { label: `Open ${top[0].name}`, kind: 'pillar', target: top[0].pillar },
                { label: 'Filter Certs', kind: 'cert', target: top[0].cert },
                { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' }
            ],
            followUps: ['How to contact Chinmay', 'Executive / CISO view'],
            mood: 'happy'
        };
    };

    const getLocalReply = (rawQuery) => {
        const q = rawQuery.toLowerCase();
        if (/^(role\/jd fit:|match role|jd fit|job description)/i.test(rawQuery.trim())) {
            return analyzeRoleFitLocal(rawQuery);
        }
        if (/^(hi|hello|hey|namaste|yo)\b/.test(q.trim())) {
            return {
                text: ['Hey there! Ask me about Chinmay\'s **2026 resume**, **4 security pillars**, **free labs**, or tap **Role / JD Fit** to check alignment.'],
                actions: [
                    { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' },
                    { label: 'Explore 4 Pillars', kind: 'section', target: 'capabilities' }
                ],
                followUps: ['Recruiter 30s summary', 'For Family (Simple)'],
                mood: 'happy'
            };
        }
        let best = null;
        let bestScore = 0;
        LOCAL_ANSWERS.forEach((entry) => {
            const score = entry.keys.reduce((sum, kw) => sum + (q.includes(kw) ? (kw.length > 4 ? 2 : 1) : 0), 0);
            if (score > bestScore) { bestScore = score; best = entry; }
        });
        if (best) return { text: best.text, actions: best.actions, followUps: best.followUps || [], mood: 'happy' };
        if (rawQuery.trim().split(/\s+/).length >= 5) {
            return analyzeRoleFitLocal(rawQuery);
        }
        return {
            text: ['I can give you a quick tour! Ask about his **resume**, **4 security pillars**, **Osmos / MAQ experience**, **31 certs**, **free labs**, or paste a role to check fit.'],
            actions: [
                { label: '2026 Resume (PDF)', kind: 'link', target: '/Chinmay_Dhok_Resume_2026.pdf' },
                { label: 'Executive Playbook', kind: 'link', target: '/strategic-playbook' },
                { label: 'Family Page', kind: 'link', target: '/parents' }
            ],
            followUps: ['4 Security Pillars', 'Free Student Labs'],
            mood: 'focus'
        };
    };

    // ---------------- Live Feeds (Tab 2) ----------------
    const FEEDS = {
        threats: [
            { tag: 'OFFICIAL · INDIA', title: 'CERT-In Advisories & Vulnerability Notes', detail: 'India\'s national cyber emergency response team publishes critical advisories, CVEs, and incident guidance.', url: 'https://www.cert-in.org.in/' },
            { tag: 'OFFICIAL · US', title: 'CISA Known Exploited Vulnerabilities', detail: 'Live catalog of actively exploited zero-days and edge/VPN flaws requiring urgent patching.', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
            { tag: 'THREAT INTEL', title: 'The Hacker News — Breaches & 0-Days', detail: 'Daily coverage of active ransomware campaigns, cloud breaches, and enterprise zero-days.', url: 'https://thehackernews.com/' },
            { tag: 'SOC / BLUE TEAM', title: 'SANS Internet Storm Center (ISC)', detail: 'Daily threat diaries and analyst write-ups from the global SOC community.', url: 'https://isc.sans.edu/' }
        ],
        ai: [
            { tag: 'GOOGLE AI', title: 'Google AI Blog — Gemini & Models', detail: 'Official announcements on Gemini releases, multimodal capabilities, and developer agent tooling.', url: 'https://blog.google/technology/ai/' },
            { tag: 'TECH COMMUNITY', title: 'Hacker News (Y Combinator)', detail: 'Top engineering & AI discussions covering model launches, CVEs, and security research.', url: 'https://news.ycombinator.com/' },
            { tag: 'FRONTIER LAB', title: 'OpenAI News & Model Updates', detail: 'Release notes on reasoning models, API safety controls, and production agentic workflows.', url: 'https://openai.com/news/' },
            { tag: 'ON-SITE PLAYBOOK', title: 'AI Strategy & 4-Pillar Playbook', detail: 'Zero-Trust patterns for securing tool-using agents, MCP integrations, and prompt boundaries.', url: '/strategic-playbook' }
        ]
    };

    const SOURCE_LINKS = {
        threats: [
            { label: 'CERT-In', href: 'https://www.cert-in.org.in/' },
            { label: 'CISA KEV', href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
            { label: 'THN', href: 'https://thehackernews.com/' },
            { label: 'Daily Brief', href: '/sparks/daily-news', internal: true }
        ],
        ai: [
            { label: 'Google AI', href: 'https://blog.google/technology/ai/' },
            { label: 'OpenAI', href: 'https://openai.com/news/' },
            { label: 'Hacker News', href: 'https://news.ycombinator.com/' },
            { label: 'Playbook', href: '/strategic-playbook', internal: true }
        ]
    };

    // ---------------- Quiz Banks (Tab 3: Everyday Safety + Pro Cyber) ----------------
    const EVERYDAY_QUIZ_BANK = [
        { q: 'Someone buys your sofa online and sends a QR code asking for your UPI PIN to "receive" ₹5,000. What should you do?', opts: ['Decline immediately & block', 'Enter your UPI PIN once', 'Send ₹1 to test first', 'Share an SMS OTP'], a: 0, exp: 'Golden rule: UPI PIN is ONLY for sending money, never for receiving it.' },
        { q: 'A video call from "Cyber Police" says your parcel has contraband and puts you under "Digital Arrest".', opts: ['Hang up — it is 100% a scam', 'Stay on video until cleared', 'Transfer a verification deposit', 'Share Aadhaar & bank balance'], a: 0, exp: 'Real police and courts never conduct arrests over video calls or ask for "verification transfers".' },
        { q: 'Which WhatsApp setting stops scammers from stealing your account even if they trick you out of an SMS code?', opts: ['Two-Step Verification PIN', 'Turning off read receipts', 'Hiding your profile photo', 'Using dark mode'], a: 0, exp: 'A 6-digit Two-Step Verification PIN (Settings → Account) blocks SIM/OTP hijackers.' },
        { q: 'You get an urgent voice call sounding like your relative begging for cash right now.', opts: ['Hang up & call their saved number', 'Send half the money immediately', 'Ask for a new UPI ID', 'Forward the call to a stranger'], a: 0, exp: 'AI voice cloning can mimic relatives in seconds — always call back on a saved number or check a family safe word.' },
        { q: 'A chat message sends "Wedding_Invite.apk" or "Traffic_Challan.apk" to download on Android.', opts: ['Never install .apk files from chats', 'Install only on Wi-Fi', 'Grant SMS permission to view it', 'Forward to family first'], a: 0, exp: 'Chat-sent .apk files can secretly steal OTPs and take over banking apps. Use only official app stores.' }
    ];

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

    const prepareQuizRound = (mode = 'everyday') => shuffle(mode === 'everyday' ? EVERYDAY_QUIZ_BANK : QUIZ_BANK).map((item) => ({
        q: item.q,
        exp: item.exp,
        opts: shuffle(item.opts.map((label, idx) => ({ label, isRight: idx === item.a })))
    }));

    const safeHref = (raw) => {
        if (typeof raw !== 'string') return null;
        const trimmed = raw.trim();
        if (/^(https?:|mailto:)/i.test(trimmed)) return { href: trimmed, external: !trimmed.startsWith('mailto:') };
        if (/^\.?\/?[a-z0-9/_-]+(\.html|\.pdf)?$/i.test(trimmed)) return { href: trimmed, external: trimmed.endsWith('.pdf') };
        return null;
    };

    // ---------------- State ----------------
    let activeTab = 'ask';
    let radarFilter = 'threats';
    let quizMode = 'everyday';
    let quizRound = prepareQuizRound(quizMode);
    let quizPos = 0;
    let quizScore = 0;
    let quizStreak = 0;
    let quizDone = false;
    let selectedOptIdx = null;
    let isBusy = false;
    let jdBoxOpen = false;
    let currentSection = 'hero';
    let geminiConfirmed = false;
    let abortCtrl = null;

    const initialGreeting = () => ({
        role: 'bot',
        text: ['Hi! I\'m **Aegis**, Chinmay\'s security agent. Ask anything, jump straight to a pillar or cert filter, or tap **Role / JD Fit** to check alignment.'],
        actions: [],
        followUps: []
    });

    let chatHistory = [initialGreeting()];

    // ---------------- Build DOM Shell ----------------
    const root = el('aside', { id: 'secbot-root', class: 'secbot-root', 'aria-label': 'Aegis security agent' });
    const panel = el('section', { id: 'secbot-panel', class: 'secbot-panel', role: 'dialog', 'aria-label': 'Aegis Portfolio and Cyber Agent', hidden: true });
    const topRule = el('div', { class: 'secbot-top-rule', 'aria-hidden': 'true' });

    const headBuddy = buildBuddySvg({ interactive: false, cls: 'secbot-head-avatar' });
    const modePill = el('span', { class: 'secbot-mode-pill', title: 'Guarded · ₹100/day cap (IST reset)' });
    modePill.append(el('span', { class: 'secbot-mode-dot', 'aria-hidden': 'true' }), el('span', { id: 'secbot-mode-label' }, 'Aegis Agent'));
    const statusLine = el('span', { class: 'secbot-status-line' }, 'Online · Context-aware guide');

    const resetBtn = el('button', { type: 'button', class: 'secbot-icon-btn', 'aria-label': 'Reset conversation', title: 'New chat' });
    resetBtn.appendChild(buildResetIcon());
    const closeBtn = el('button', { type: 'button', class: 'secbot-icon-btn', 'aria-label': 'Close SecBot panel' });
    closeBtn.appendChild(buildCloseIcon());

    const panelHead = el('div', { class: 'secbot-panel-head' });
    const headBrand = el('div', { class: 'secbot-head-brand' });
    const headTitles = el('div', { class: 'secbot-head-titles' });
    const modeRow = el('div', { class: 'secbot-mode-row' });
    modeRow.append(el('h3', { class: 'secbot-title' }, 'Aegis'), modePill);
    headTitles.append(modeRow, statusLine);
    headBrand.append(headBuddy.svg, headTitles);
    const headActions = el('div', { class: 'secbot-head-actions' });
    headActions.append(resetBtn, closeBtn);
    panelHead.append(headBrand, headActions);

    const tabConfig = [
        { id: 'ask', label: 'Ask' },
        { id: 'radar', label: 'Live Radar' },
        { id: 'quiz', label: 'Quiz' }
    ];

    const tabsBar = el('div', { class: 'secbot-tabs', role: 'tablist', 'aria-label': 'SecBot modes' });
    const tabCountEls = {};
    const tabButtons = tabConfig.map((t, idx) => {
        const btn = el('button', {
            type: 'button',
            id: `secbot-tab-${t.id}`,
            class: 'secbot-tab',
            role: 'tab',
            'data-tab': t.id,
            'aria-controls': 'secbot-body',
            'aria-selected': idx === 0 ? 'true' : 'false',
            tabindex: idx === 0 ? '0' : '-1'
        });
        btn.appendChild(el('span', {}, t.label));
        if (t.id === 'radar') {
            const c = el('span', { class: 'secbot-tab-count', 'aria-hidden': 'true' }, String(FEEDS.threats.length + FEEDS.ai.length));
            tabCountEls.radar = c;
            btn.appendChild(c);
        } else if (t.id === 'quiz') {
            const c = el('span', { class: 'secbot-tab-count', 'aria-hidden': 'true' }, String(EVERYDAY_QUIZ_BANK.length + QUIZ_BANK.length));
            tabCountEls.quiz = c;
            btn.appendChild(c);
        }
        tabsBar.appendChild(btn);
        return btn;
    });

    const bodyEl = el('div', { id: 'secbot-body', class: 'secbot-body', role: 'tabpanel', 'aria-labelledby': 'secbot-tab-ask' });
    panel.append(topRule, panelHead, tabsBar, bodyEl);
    root.appendChild(panel);

    // Proactive 30s idle briefing card + whisper + animated buddy launcher
    const idleCard = el('article', { class: 'secbot-idle-card', hidden: true, role: 'status', 'aria-live': 'polite' });
    const whisper = el('div', { class: 'secbot-whisper', hidden: true, role: 'status', 'aria-live': 'polite' });
    const whisperBtn = el('button', { type: 'button', class: 'secbot-whisper-btn' });
    const whisperClose = el('button', { type: 'button', class: 'secbot-whisper-close', 'aria-label': 'Dismiss suggestion' }, '×');
    whisper.append(whisperBtn, whisperClose);

    const launcherWrap = el('div', { class: 'secbot-launcher-wrap' });
    const hintPill = el('span', { class: 'secbot-launcher-hint', 'aria-hidden': 'true' }, 'Ask Aegis');
    const launcherBuddy = buildBuddySvg({ interactive: true, cls: 'secbot-buddy-svg' });
    const launcher = el('button', {
        type: 'button',
        class: 'secbot-avatar-btn',
        'aria-expanded': 'false',
        'aria-controls': 'secbot-panel',
        'aria-label': 'Open Aegis AI agent, live radar and quiz'
    });
    launcher.append(launcherBuddy.svg, el('span', { class: 'secbot-online-badge', 'aria-hidden': 'true' }));
    launcherWrap.append(whisper, hintPill, launcher);
    root.append(idleCard, launcherWrap);
    document.body.appendChild(root);

    // Set Gemini badge when backend confirms Gemini mode
    const setGeminiBadge = (remainingPct) => {
        if (geminiConfirmed) return;
        geminiConfirmed = true;
        modePill.classList.add('is-gemini');
        const label = document.getElementById('secbot-mode-label');
        if (label) label.textContent = 'Gemini Live';
        const pctNote = Number.isFinite(remainingPct) ? ` (${remainingPct}% left today IST)` : '';
        modePill.title = `Gemini Live · Secret-Guarded · ₹100/day cap${pctNote}`;
    };

    let statusSynced = false;
    const syncBackendStatus = () => {
        if (statusSynced) return;
        statusSynced = true;
        fetch('/api/secbot', { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (data && data.configured && data.mode === 'gemini') {
                    setGeminiBadge(data.budget?.remainingPct);
                }
            })
            .catch(() => {});
    };

    // Brief happy-eye celebration
    let happyTimer = null;
    const pulseHappy = (ms = 1400) => {
        root.classList.add('is-happy');
        if (happyTimer) window.clearTimeout(happyTimer);
        happyTimer = window.setTimeout(() => root.classList.remove('is-happy'), ms);
    };

    // 60fps Cursor-Tracking Eyes (Cached center rect + gated on scroll!)
    if (!prefersReducedMotion && !isCoarsePointer) {
        let eyeRaf = null;
        let lastPt = null;
        let cachedCenter = null;
        const refreshCenter = () => {
            const rect = launcher.getBoundingClientRect();
            cachedCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        };
        refreshCenter();
        window.addEventListener('resize', () => { cachedCenter = null; }, { passive: true });

        const moveEyes = () => {
            if (!lastPt || document.documentElement.classList.contains('is-scrolling')) { eyeRaf = null; return; }
            if (!cachedCenter) refreshCenter();
            const dx = Math.max(-1, Math.min(1, (lastPt.x - cachedCenter.x) / 260));
            const dy = Math.max(-1, Math.min(1, (lastPt.y - cachedCenter.y) / 260));
            launcherBuddy.eyesGroup.style.transform = `translate3d(${(dx * 3.2).toFixed(2)}px, ${(dy * 2.1).toFixed(2)}px, 0)`;
            eyeRaf = null;
        };
        window.addEventListener('pointermove', (e) => {
            if (document.documentElement.classList.contains('is-scrolling')) return;
            lastPt = { x: e.clientX, y: e.clientY };
            if (!eyeRaf) eyeRaf = window.requestAnimationFrame(moveEyes);
        }, { passive: true });
    }

    // ---------------- Action Dispatch (Page-Driving + Links) ----------------
    const isMainPortfolio = Boolean(document.getElementById('capabilities') && document.getElementById('projects'));
    const renderActionButton = (act) => {
        // Support both v5 { kind, target } and legacy { href, external }
        if (act.kind && act.kind !== 'link') {
            if (!isMainPortfolio) {
                const anchor = act.kind === 'section' ? act.target : act.kind === 'pillar' ? 'capabilities' : act.kind === 'cert' ? 'certifications' : 'projects';
                return el('a', { class: 'secbot-action-link', href: `/#${anchor}` }, `◎ ${act.label} →`);
            }
            const btn = el('button', { type: 'button', class: 'secbot-action-link' }, `◎ ${act.label}`);
            btn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('portfolio:agent-action', {
                    detail: { kind: act.kind, target: act.target }
                }));
                if (window.innerWidth < 680) setOpen(false);
            });
            return btn;
        }
        const info = safeHref(act.target || act.href);
        if (!info) return null;
        const attrs = { class: 'secbot-action-link', href: info.href };
        const isExt = Boolean(act.external || info.external);
        if (isExt && !info.href.startsWith('mailto:')) {
            attrs.target = '_blank';
            attrs.rel = 'noopener noreferrer';
        }
        return el('a', attrs, `${act.label} ${isExt ? '↗' : '→'}`);
    };

    const renderChatMessage = (msg, isLatestBot) => {
        const bubble = el('div', { class: `secbot-msg ${msg.role === 'user' ? 'secbot-msg-user' : 'secbot-msg-bot'}` });
        if (msg.role === 'user') {
            msg.text.forEach((line) => bubble.appendChild(el('p', {}, line)));
        } else {
            msg.text.forEach((line) => appendFormattedLine(bubble, line));
        }

        if (msg.actions && msg.actions.length) {
            const actRow = el('div', { class: 'secbot-msg-actions' });
            msg.actions.forEach((act) => {
                const node = renderActionButton(act);
                if (node) actRow.appendChild(node);
            });
            if (actRow.childNodes.length) bubble.appendChild(actRow);
        }

        if (isLatestBot && msg.followUps && msg.followUps.length) {
            const fuRow = el('div', { class: 'secbot-followups' });
            msg.followUps.forEach((q) => {
                const chip = el('button', { type: 'button', class: 'secbot-followup-chip' }, q);
                chip.addEventListener('click', () => {
                    if (q === 'Match a Role / JD') {
                        jdBoxOpen = true;
                        renderActiveTab();
                        document.getElementById('secbot-jd-input')?.focus();
                    } else {
                        submitUserPrompt(q);
                    }
                });
                fuRow.appendChild(chip);
            });
            bubble.appendChild(fuRow);
        }
        return bubble;
    };

    // ---------------- Gemini API Call + Seamless Local Fallback ----------------
    const submitUserPrompt = async (promptText) => {
        const clean = String(promptText || '').trim().slice(0, 420);
        if (!clean || isBusy) return;

        isBusy = true;
        jdBoxOpen = false;
        root.classList.add('is-thinking');
        chatHistory.push({ role: 'user', text: [clean], actions: [], followUps: [] });
        if (activeTab === 'ask') renderActiveTab();

        const chatLog = document.getElementById('secbot-chat-log');
        const typing = el('div', { class: 'secbot-msg secbot-msg-bot secbot-typing', 'aria-label': 'Thinking' });
        typing.append(el('span'), el('span'), el('span'));
        if (chatLog) {
            chatLog.appendChild(typing);
            chatLog.scrollTop = chatLog.scrollHeight;
        }

        if (abortCtrl) abortCtrl.abort();
        abortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;

        let finalReply = null;
        try {
            const prior = chatHistory.slice(-7, -1).map((m) => ({
                role: m.role === 'user' ? 'user' : 'model',
                text: (m.text || []).join(' ').slice(0, 280)
            }));
            const res = await fetch('/api/secbot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: abortCtrl ? abortCtrl.signal : undefined,
                body: JSON.stringify({ message: clean, contextSection: currentSection, history: prior })
            });
            if (res.ok) {
                const data = await res.json();
                if (data && (data.mode === 'gemini' || data.mode === 'guardrail') && Array.isArray(data.reply) && data.reply.length) {
                    if (data.mode === 'gemini') setGeminiBadge(data.budget?.remainingPct);
                    finalReply = {
                        text: data.reply,
                        actions: Array.isArray(data.actions) ? data.actions : [],
                        followUps: Array.isArray(data.followUps) ? data.followUps : [],
                        mood: data.mood === 'focus' ? 'focus' : 'happy'
                    };
                }
            }
        } catch {
            // Static host / offline / aborted — fall through to instant local agent
        }

        if (!finalReply) {
            finalReply = getLocalReply(clean);
        }

        isBusy = false;
        root.classList.remove('is-thinking');
        chatHistory.push({
            role: 'bot',
            text: finalReply.text,
            actions: finalReply.actions || [],
            followUps: finalReply.followUps || []
        });
        if (finalReply.mood === 'happy') pulseHappy(1200);
        if (activeTab === 'ask' && !panel.hidden) {
            renderActiveTab();
        }
    };

    const buildAskView = () => {
        const view = el('div', { class: 'secbot-chat-view' });
        const log = el('div', { id: 'secbot-chat-log', class: 'secbot-chat-log', 'aria-live': 'polite' });
        let lastBotIdx = -1;
        for (let i = chatHistory.length - 1; i >= 0; i -= 1) {
            if (chatHistory[i].role === 'bot') { lastBotIdx = i; break; }
        }
        chatHistory.forEach((m, i) => log.appendChild(renderChatMessage(m, i === lastBotIdx)));

        // Toggleable Role / JD Fit Composer
        const jdBox = el('div', { class: 'secbot-jd-box', hidden: !jdBoxOpen });
        const jdInput = el('textarea', {
            id: 'secbot-jd-input',
            class: 'secbot-jd-input',
            maxlength: '380',
            placeholder: 'Paste a job title or JD keywords (e.g. Cloud Security Engineer, GCP, Terraform, ISO 27001, VAPT)...',
            'aria-label': 'Paste role or job description to check fit'
        });
        const jdActions = el('div', { class: 'secbot-jd-actions' });
        const jdCancel = el('button', { type: 'button', class: 'secbot-jd-cancel' }, 'Cancel');
        const jdSubmit = el('button', { type: 'button', class: 'secbot-jd-submit' }, 'Check Fit');
        jdCancel.addEventListener('click', () => { jdBoxOpen = false; renderActiveTab(); });
        jdSubmit.addEventListener('click', () => {
            const val = jdInput.value.trim();
            if (!val) { jdInput.focus(); return; }
            submitUserPrompt(`Role/JD Fit: ${val}`);
        });
        jdActions.append(jdCancel, jdSubmit);
        jdBox.append(el('span', { class: 'secbot-jd-label' }, 'Role / JD Fit Check'), jdInput, jdActions);

        const promptStrip = el('div', { class: 'secbot-prompt-strip', 'aria-label': 'Quick questions' });
        const jdToggle = el('button', {
            type: 'button',
            class: 'secbot-jd-toggle',
            'aria-expanded': jdBoxOpen ? 'true' : 'false'
        }, '🎯 Role / JD Fit');
        jdToggle.addEventListener('click', () => {
            jdBoxOpen = !jdBoxOpen;
            renderActiveTab();
            if (jdBoxOpen) document.getElementById('secbot-jd-input')?.focus();
        });
        promptStrip.appendChild(jdToggle);

        QUICK_PROMPTS.forEach((label) => {
            const chip = el('button', { type: 'button', class: 'secbot-prompt-chip' }, label);
            chip.addEventListener('click', () => submitUserPrompt(label));
            promptStrip.appendChild(chip);
        });

        const form = el('form', { class: 'secbot-chat-form' });
        const input = el('input', {
            type: 'text',
            id: 'secbot-chat-input',
            name: 'secbot_question',
            class: 'secbot-chat-input',
            maxlength: '400',
            placeholder: 'Ask anything or jump to a section...',
            autocomplete: 'off',
            'aria-label': 'Ask Aegis a question'
        });
        const sendBtn = el('button', { type: 'submit', class: 'secbot-send-btn', 'aria-label': 'Send message' });
        sendBtn.appendChild(buildSendIcon());
        form.append(input, sendBtn);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = input.value;
            input.value = '';
            submitUserPrompt(val);
        });

        view.append(log, jdBox, promptStrip, form);
        window.requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
        return view;
    };

    const buildRadarView = () => {
        const view = el('div', { class: 'secbot-radar-view' });
        const filters = el('div', { class: 'secbot-filter-pills', role: 'group', 'aria-label': 'Filter radar feed' });
        [
            { id: 'threats', label: `Threats (${FEEDS.threats.length})` },
            { id: 'ai', label: `AI & HN (${FEEDS.ai.length})` }
        ].forEach((f) => {
            const pill = el('button', {
                type: 'button',
                class: `secbot-filter-pill${radarFilter === f.id ? ' active' : ''}`,
                'aria-pressed': radarFilter === f.id ? 'true' : 'false'
            }, f.label);
            pill.addEventListener('click', () => { radarFilter = f.id; renderActiveTab(); });
            filters.appendChild(pill);
        });

        const list = el('div', { class: 'secbot-feed-list' });
        FEEDS[radarFilter].forEach((item) => {
            const info = safeHref(item.url);
            const cardAttrs = { class: 'secbot-feed-item' };
            let tag = 'article';
            if (info) {
                tag = 'a';
                cardAttrs.href = info.href;
                if (info.external) { cardAttrs.target = '_blank'; cardAttrs.rel = 'noopener noreferrer'; }
            }
            const card = el(tag, cardAttrs);
            const meta = el('div', { class: 'secbot-feed-meta' });
            meta.appendChild(el('span', { class: 'secbot-feed-tag' }, item.tag.replace(/^LIVE\s*·\s*/i, '')));
            if (info) meta.appendChild(el('span', { class: 'secbot-feed-arrow', 'aria-hidden': 'true' }, info.external ? '↗' : '→'));
            card.append(meta, el('h4', { class: 'secbot-feed-title' }, item.title), el('p', { class: 'secbot-feed-detail' }, item.detail));
            list.appendChild(card);
        });

        const srcRow = el('div', { class: 'secbot-source-row', 'aria-label': 'Quick sources' });
        (SOURCE_LINKS[radarFilter] || []).forEach((s) => {
            const attrs = { class: 'secbot-source-chip', href: s.href };
            if (!s.internal) { attrs.target = '_blank'; attrs.rel = 'noopener noreferrer'; }
            srcRow.appendChild(el('a', attrs, s.internal ? `${s.label} →` : `${s.label} ↗`));
        });

        view.append(filters, list, srcRow);
        return view;
    };

    const resetQuiz = (nextMode) => {
        if (nextMode) quizMode = nextMode;
        quizRound = prepareQuizRound(quizMode);
        quizPos = 0; quizScore = 0; quizStreak = 0; quizDone = false; selectedOptIdx = null;
        renderActiveTab();
    };

    const buildQuizView = () => {
        const view = el('div', { class: 'secbot-quiz-view' });

        // 2-pill mode toggle: Everyday Safety vs Pro Cyber Quiz
        const modeBar = el('div', { class: 'secbot-filter-pills secbot-quiz-modes', role: 'group', 'aria-label': 'Choose quiz mode' });
        [
            { id: 'everyday', label: `Everyday Safety (${EVERYDAY_QUIZ_BANK.length})` },
            { id: 'pro', label: `Pro Cyber (${QUIZ_BANK.length})` }
        ].forEach((m) => {
            const pill = el('button', {
                type: 'button',
                class: `secbot-filter-pill${quizMode === m.id ? ' active' : ''}`,
                'aria-pressed': quizMode === m.id ? 'true' : 'false'
            }, m.label);
            pill.addEventListener('click', () => {
                if (quizMode !== m.id) resetQuiz(m.id);
            });
            modeBar.appendChild(pill);
        });
        view.appendChild(modeBar);

        if (quizDone) {
            const total = quizRound.length;
            const pct = Math.round((quizScore / total) * 100);
            const summary = el('div', { class: 'secbot-quiz-summary' });
            summary.append(
                el('span', { class: 'secbot-feed-tag' }, quizMode === 'everyday' ? 'SAFETY CHECK COMPLETE' : 'ROUND COMPLETE'),
                el('strong', { class: 'secbot-quiz-final-score' }, `${quizScore} / ${total}`),
                el(
                    'p',
                    { class: 'secbot-quiz-final-sub' },
                    quizMode === 'everyday'
                        ? `${pct}% awareness across UPI, WhatsApp, 2FA, Digital Arrest & AI voice scams.`
                        : `${pct}% accuracy across Cloud, AppSec, CSP & AI Security.`
                ),
                (() => {
                    const retry = el('button', { type: 'button', class: 'secbot-quiz-next' }, 'Play New Round');
                    retry.addEventListener('click', () => resetQuiz(quizMode));
                    return retry;
                })()
            );
            if (quizMode === 'everyday') {
                summary.appendChild(el('a', { class: 'secbot-quiz-cta-link', href: '/cyber-safety' }, 'Take Full 12-Point Check + Fix Plan →'));
            }
            view.appendChild(summary);
            return view;
        }

        const total = quizRound.length;
        const item = quizRound[quizPos];
        const answered = selectedOptIdx !== null;

        const track = el('div', { class: 'secbot-quiz-progress', 'aria-hidden': 'true' });
        const fill = el('div', { class: 'secbot-quiz-progress-fill' });
        fill.style.width = `${Math.round(((quizPos + (answered ? 1 : 0)) / total) * 100)}%`;
        track.appendChild(fill);

        const status = el('div', { class: 'secbot-quiz-status' });
        status.append(
            el('span', { class: 'secbot-quiz-qnum' }, `Question ${quizPos + 1} / ${total}`),
            el('span', { class: 'secbot-quiz-score' }, `Score ${quizScore} · Streak ${quizStreak}`)
        );

        const qTitle = el('h4', { class: 'secbot-quiz-question' }, item.q);
        const box = el('div', { class: 'secbot-quiz-box' });
        const letters = ['A', 'B', 'C', 'D'];
        item.opts.forEach((opt, idx) => {
            const cls = ['secbot-quiz-opt'];
            if (answered) {
                if (opt.isRight) cls.push('is-correct');
                else if (idx === selectedOptIdx) cls.push('is-wrong');
            }
            const btn = el('button', { type: 'button', class: cls.join(' '), disabled: answered });
            btn.append(el('span', { class: 'secbot-quiz-letter', 'aria-hidden': 'true' }, letters[idx]), el('span', {}, opt.label));
            btn.addEventListener('click', () => {
                if (selectedOptIdx !== null) return;
                selectedOptIdx = idx;
                if (opt.isRight) { quizScore += 1; quizStreak += 1; pulseHappy(1500); }
                else quizStreak = 0;
                renderActiveTab();
            });
            box.appendChild(btn);
        });

        view.append(track, status, qTitle, box);

        if (answered) {
            const right = Boolean(item.opts[selectedOptIdx]?.isRight);
            view.appendChild(el('p', { class: `secbot-quiz-exp ${right ? 'is-correct' : 'is-wrong'}` }, `${right ? 'Correct — ' : 'Not quite — '}${item.exp}`));
            const isLast = quizPos >= total - 1;
            const nextBtn = el('button', { type: 'button', class: 'secbot-quiz-next' }, isLast ? 'Finish & View Score' : 'Next Question →');
            nextBtn.addEventListener('click', () => {
                if (isLast) quizDone = true;
                else { quizPos += 1; selectedOptIdx = null; }
                renderActiveTab();
            });
            view.appendChild(nextBtn);
        }

        if (quizMode === 'everyday') {
            view.appendChild(el('a', { class: 'secbot-quiz-cta-link', href: '/cyber-safety' }, 'Full 12-Point Cyber Safety Check + Fix Plan →'));
        }
        return view;
    };

    const syncTabs = () => {
        tabButtons.forEach((btn) => {
            const active = btn.dataset.tab === activeTab;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
            btn.setAttribute('tabindex', active ? '0' : '-1');
        });
        bodyEl.setAttribute('aria-labelledby', `secbot-tab-${activeTab}`);
    };

    const renderActiveTab = () => {
        syncTabs();
        if (activeTab === 'ask') bodyEl.replaceChildren(buildAskView());
        else if (activeTab === 'radar') bodyEl.replaceChildren(buildRadarView());
        else bodyEl.replaceChildren(buildQuizView());
    };

    const setActiveTab = (id, focusTab = false) => {
        if (!tabConfig.some((t) => t.id === id)) return;
        activeTab = id;
        renderActiveTab();
        if (focusTab) document.getElementById(`secbot-tab-${id}`)?.focus();
    };

    let idleHideTimer = null;
    const hideIdleCard = () => {
        idleCard.hidden = true;
        if (idleHideTimer) { window.clearTimeout(idleHideTimer); idleHideTimer = null; }
    };

    let whisperHideTimer = null;
    const hideWhisper = () => {
        whisper.hidden = true;
        if (whisperHideTimer) { window.clearTimeout(whisperHideTimer); whisperHideTimer = null; }
    };

    const setOpen = (open, restoreFocus = false) => {
        panel.hidden = !open;
        launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
        root.classList.toggle('is-open', open);
        if (open) {
            hideWhisper();
            hideIdleCard();
            pulseHappy(900);
            syncBackendStatus();
            renderActiveTab();
        } else if (restoreFocus) {
            launcher.focus();
        }
    };

    // Proactive Section Whispers (Max 2/session, dismissible, zero popups on load)
    const WHISPERS = {
        capabilities: { text: 'Want me to jump straight to Cloud, AppSec, CodeSec, or GRC?', prompt: '4 Security Pillars' },
        projects: { text: 'Paste a role or ask which live lab matches your team →', openJd: true },
        experience: { text: 'Curious how Chinmay grew from Cloud Infra to 4-Pillar InfoSec?', prompt: 'Recruiter 30s summary' },
        certifications: { text: 'Tap me to filter his 31 certs by AI, Cloud, Identity, or GRC', prompt: 'Filter certifications by domain' }
    };

    let whispersShown = 0;
    let whisperTimer = null;
    let whispersDismissed = false;
    try { whispersDismissed = sessionStorage.getItem('aegis_whispers_off') === '1'; } catch {}

    const showWhisperFor = (secId) => {
        const cfg = WHISPERS[secId];
        if (!cfg || whispersDismissed || whispersShown >= 2 || !panel.hidden || !idleCard.hidden) return;
        whispersShown += 1;
        whisperBtn.textContent = cfg.text;
        whisperBtn.onclick = () => {
            hideWhisper();
            activeTab = 'ask';
            if (cfg.openJd) {
                jdBoxOpen = true;
                setOpen(true);
                document.getElementById('secbot-jd-input')?.focus();
            } else {
                setOpen(true);
                submitUserPrompt(cfg.prompt);
            }
        };
        whisper.hidden = false;
        if (whisperHideTimer) window.clearTimeout(whisperHideTimer);
        whisperHideTimer = window.setTimeout(hideWhisper, 9000);
    };

    whisperClose.addEventListener('click', (e) => {
        e.stopPropagation();
        whispersDismissed = true;
        try { sessionStorage.setItem('aegis_whispers_off', '1'); } catch {}
        hideWhisper();
    });

    if ('IntersectionObserver' in window) {
        const secObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                currentSection = entry.target.id;
                if (whisperTimer) window.clearTimeout(whisperTimer);
                if (WHISPERS[currentSection] && !whispersDismissed && whispersShown < 2 && panel.hidden) {
                    const snap = currentSection;
                    whisperTimer = window.setTimeout(() => {
                        if (currentSection === snap) showWhisperFor(snap);
                    }, 2800);
                }
            });
        }, { threshold: 0.3 });
        document.querySelectorAll('section[id]').forEach((s) => secObs.observe(s));
    }

    // ---------------- 30s Idle Proactive Greeting + Live News Card (Budget-Aware) ----------------
    const getGreeting = () => {
        const hr = new Date().getHours();
        if (hr < 12) return 'Good morning!';
        if (hr < 17) return 'Good afternoon!';
        return 'Good evening!';
    };

    let idleShown = false;
    try { idleShown = sessionStorage.getItem('aegis_idle_shown') === '1'; } catch {}
    let idleTimer = null;
    let idleHovered = false;
    let idleFocused = false;
    let lastIdleMove = 0;

    const isIdleActive = () => idleHovered || idleFocused || idleCard.contains(document.activeElement);

    const scheduleIdleHide = (ms = 24000) => {
        if (idleHideTimer) window.clearTimeout(idleHideTimer);
        idleHideTimer = window.setTimeout(() => {
            if (!isIdleActive()) hideIdleCard();
        }, ms);
    };

    const renderIdleBriefing = (apiData) => {
        if (whispersDismissed || document.hidden || !panel.hidden) return;
        const remainingPct = Number(apiData?.budget?.remainingPct);
        if (!Number.isFinite(remainingPct) || remainingPct <= 0) return;

        hideWhisper();

        const isGemini = Boolean(apiData?.configured && apiData?.mode === 'gemini');
        if (isGemini) setGeminiBadge(remainingPct);

        const story = FEEDS.threats[0] || FEEDS.ai[0];
        const topBar = el('div', { class: 'secbot-top-rule', 'aria-hidden': 'true' });

        const head = el('div', { class: 'secbot-idle-head' });
        const greetWrap = el('div', { class: 'secbot-idle-greet-wrap' });
        const greetRow = el('div', { class: 'secbot-mode-row' });
        const badge = el(
            'span',
            { class: `secbot-mode-pill${isGemini ? ' is-gemini' : ''}` },
            isGemini ? 'Gemini Live' : 'Aegis Live'
        );
        greetRow.append(el('strong', { class: 'secbot-idle-title' }, getGreeting()), badge);
        greetWrap.append(greetRow, el('span', { class: 'secbot-idle-sub' }, 'Quick cyber update while you pause'));
        const dismissBtn = el('button', { type: 'button', class: 'secbot-whisper-close', 'aria-label': 'Dismiss Aegis greeting' }, '×');
        dismissBtn.addEventListener('click', (e) => { e.stopPropagation(); hideIdleCard(); });
        head.append(greetWrap, dismissBtn);

        const body = el('div', { class: 'secbot-idle-body' });
        if (story) {
            const info = safeHref(story.url);
            const newsAttrs = { class: 'secbot-idle-news' };
            const newsTag = info ? 'a' : 'div';
            if (info) {
                newsAttrs.href = info.href;
                if (info.external) { newsAttrs.target = '_blank'; newsAttrs.rel = 'noopener noreferrer'; }
            }
            const newsCard = el(newsTag, newsAttrs);
            newsCard.append(
                el('span', { class: 'secbot-idle-news-tag' }, 'LIVE RADAR'),
                el('span', { class: 'secbot-idle-news-title' }, story.title)
            );
            body.appendChild(newsCard);
        }

        const ctaRow = el('div', { class: 'secbot-idle-actions' });
        const chatBtn = el('button', { type: 'button', class: 'secbot-idle-cta is-primary' }, 'Chat with Aegis');
        chatBtn.addEventListener('click', () => { activeTab = 'ask'; setOpen(true); });
        const safetyBtn = el('a', { class: 'secbot-idle-cta', href: '/cyber-safety' }, '90s Safety Check');
        const radarBtn = el('button', { type: 'button', class: 'secbot-idle-cta' }, 'Live Radar');
        radarBtn.addEventListener('click', () => { activeTab = 'radar'; setOpen(true); });
        ctaRow.append(chatBtn, safetyBtn, radarBtn);
        body.appendChild(ctaRow);

        idleCard.replaceChildren(topBar, head, body);
        idleCard.hidden = false;
        pulseHappy(1800);
        scheduleIdleHide(24000);
    };

    idleCard.addEventListener('pointerenter', () => {
        idleHovered = true;
        if (idleHideTimer) window.clearTimeout(idleHideTimer);
    });
    idleCard.addEventListener('pointerleave', () => {
        idleHovered = false;
        if (!idleCard.hidden && !isIdleActive()) scheduleIdleHide(8000);
    });
    idleCard.addEventListener('focusin', () => {
        idleFocused = true;
        if (idleHideTimer) window.clearTimeout(idleHideTimer);
    });
    idleCard.addEventListener('focusout', () => {
        window.requestAnimationFrame(() => {
            idleFocused = idleCard.contains(document.activeElement);
            if (!idleCard.hidden && !isIdleActive()) scheduleIdleHide(8000);
        });
    });

    const triggerIdleCheck = () => {
        if (idleShown || whispersDismissed || document.hidden || !panel.hidden) return;
        idleShown = true;
        try { sessionStorage.setItem('aegis_idle_shown', '1'); } catch {}
        fetch('/api/secbot', { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => { if (data) renderIdleBriefing(data); })
            .catch(() => {});
    };

    const resetIdleTimer = () => {
        if (idleShown || whispersDismissed) return;
        if (idleTimer) window.clearTimeout(idleTimer);
        if (!document.hidden && panel.hidden) {
            idleTimer = window.setTimeout(triggerIdleCheck, 30000);
        }
    };

    if (!idleShown && !whispersDismissed) {
        ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'].forEach((evt) => {
            window.addEventListener(evt, resetIdleTimer, { passive: true });
        });
        window.addEventListener('pointermove', () => {
            const now = Date.now();
            if (now - lastIdleMove > 1500) {
                lastIdleMove = now;
                resetIdleTimer();
            }
        }, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && idleTimer) window.clearTimeout(idleTimer);
            else resetIdleTimer();
        });
        resetIdleTimer();
    }

    // Host page event hook
    window.addEventListener('secbot:open', (e) => {
        const tab = e.detail?.tab;
        if (tab && tabConfig.some((t) => t.id === tab)) activeTab = tab;
        if (e.detail?.quizMode) {
            quizMode = e.detail.quizMode;
            quizRound = prepareQuizRound(quizMode);
            quizPos = 0; quizScore = 0; quizStreak = 0; quizDone = false; selectedOptIdx = null;
        }
        setOpen(true);
        if (e.detail?.prompt) submitUserPrompt(e.detail.prompt);
    });

    launcher.addEventListener('click', () => setOpen(panel.hidden));
    closeBtn.addEventListener('click', () => setOpen(false, true));
    resetBtn.addEventListener('click', () => {
        if (abortCtrl) abortCtrl.abort();
        isBusy = false;
        jdBoxOpen = false;
        root.classList.remove('is-thinking');
        chatHistory = [initialGreeting()];
        activeTab = 'ask';
        renderActiveTab();
    });

    tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
        btn.addEventListener('keydown', (e) => {
            let next = null;
            if (e.key === 'ArrowRight') next = (idx + 1) % tabButtons.length;
            else if (e.key === 'ArrowLeft') next = (idx - 1 + tabButtons.length) % tabButtons.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = tabButtons.length - 1;
            if (next !== null) {
                e.preventDefault();
                setActiveTab(tabButtons[next].dataset.tab, true);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !panel.hidden) setOpen(false, true);
    });

    // Stop internal clicks from detaching during replaceChildren() and tripping the outside-click closer
    panel.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-open-secbot]')) return;
        const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
        if (path.includes(root) || path.includes(panel)) return;
        if (!panel.hidden && !root.contains(e.target)) setOpen(false);
    });

    // Clear footer QR code
    const pageFooter = document.querySelector('footer');
    if (pageFooter && 'IntersectionObserver' in window) {
        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => root.classList.toggle('is-near-footer', entry.isIntersecting));
        }, { threshold: 0.05 });
        footerObs.observe(pageFooter);
    }

    // Hydrate live feed JSON (no /api/secbot call on load!)
    const formatAge = (iso) => {
        const ms = Date.now() - Date.parse(iso);
        if (!Number.isFinite(ms) || ms < 0) return 'Live';
        const mins = Math.floor(ms / 60000);
        if (mins < 2) return 'Just now';
        if (mins < 60) return `${mins}m ago`;
        const hrs = Math.floor(mins / 60);
        return hrs < 48 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
    };

    fetch('/secbot-feed.json', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((live) => {
            if (!live || typeof live !== 'object') return;
            const merge = (key, arr, max) => {
                if (!Array.isArray(arr)) return;
                const valid = arr.filter((x) => x && typeof x.tag === 'string' && typeof x.title === 'string' && typeof x.detail === 'string').slice(0, max);
                if (!valid.length) return;
                const seen = new Set(valid.map((i) => i.title));
                FEEDS[key] = valid.concat(FEEDS[key].filter((i) => !seen.has(i.title)));
            };
            merge('threats', live.threats, 10);
            merge('ai', live.ai, 7);
            if (tabCountEls.radar) tabCountEls.radar.textContent = String(FEEDS.threats.length + FEEDS.ai.length);
            if (typeof live.updated_at === 'string' && live.updated_at) {
                statusLine.textContent = `Online · Radar updated ${formatAge(live.updated_at)}`;
            }
            if (!panel.hidden && activeTab === 'radar') renderActiveTab();
        })
        .catch(() => {});

    renderActiveTab();
})();
