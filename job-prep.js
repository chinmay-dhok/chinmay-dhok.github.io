/* ==========================================================================
   Job Prep & Role Intelligence Studio — Client-Side Engine
   100% local, zero inline JS, strict CSP compatible, safe DOM APIs only.
   ========================================================================== */

(() => {
    'use strict';

    const DNS_SIGNATURES = [
        { pattern: /_spf\.google\.com|google-site-verification|gappssmtp/i, name: 'Google Workspace / GCP', cat: 'Cloud & Email' },
        { pattern: /protection\.outlook\.com|selector[12]\._domainkey|microsoft|ms=/i, name: 'Microsoft 365 / Entra ID', cat: 'Identity & Email' },
        { pattern: /amazonses\.com|\baws\b|cloudfront|route53/i, name: 'AWS / Amazon SES', cat: 'Cloud & Email' },
        { pattern: /salesforce|exacttarget|pardot|sfmc/i, name: 'Salesforce / Marketing Cloud', cat: 'CRM' },
        { pattern: /zendesk/i, name: 'Zendesk', cat: 'Support' },
        { pattern: /freshdesk|freshworks/i, name: 'Freshworks', cat: 'Support' },
        { pattern: /hubspot|hsemail/i, name: 'HubSpot', cat: 'CRM & Marketing' },
        { pattern: /sendgrid/i, name: 'Twilio SendGrid', cat: 'Transactional Email' },
        { pattern: /mailgun/i, name: 'Mailgun', cat: 'Transactional Email' },
        { pattern: /mcsv\.net|mailchimp/i, name: 'Mailchimp', cat: 'Marketing' },
        { pattern: /postmark/i, name: 'Postmark', cat: 'Transactional Email' },
        { pattern: /marketo|mktomail/i, name: 'Adobe Marketo', cat: 'Marketing' },
        { pattern: /okta/i, name: 'Okta SSO', cat: 'Identity' },
        { pattern: /pphosted|proofpoint/i, name: 'Proofpoint Email Security', cat: 'Email Security' },
        { pattern: /mimecast/i, name: 'Mimecast', cat: 'Email Security' },
        { pattern: /atlassian/i, name: 'Atlassian (Jira / Confluence)', cat: 'Engineering' },
        { pattern: /docusign/i, name: 'DocuSign', cat: 'CLM / Operations' },
        { pattern: /workday/i, name: 'Workday', cat: 'HR / ERP' },
        { pattern: /servicenow/i, name: 'ServiceNow', cat: 'ITSM / GRC' },
        { pattern: /v=DMARC1/i, name: 'DMARC Policy Present', cat: 'Email Security' },
        { pattern: /p=reject/i, name: 'Strict DMARC (p=reject)', cat: 'Email Security' },
        { pattern: /p=quarantine/i, name: 'DMARC Quarantine', cat: 'Email Security' }
    ];

    const TECH_CATALOG = [
        'GCP', 'Azure', 'AWS', 'Terraform', 'Pulumi', 'Kubernetes', 'Docker', 'Helm',
        'IAM', 'Zero Trust', 'Tailscale', 'Okta', 'Entra ID', 'SSO', 'SCIM', 'PAM',
        'GitHub Actions', 'GitLab CI', 'Azure DevOps', 'Jenkins', 'CI/CD',
        'Python', 'Go', 'SQL', 'PySpark', 'Spark', 'Databricks', 'Snowflake', 'BigQuery',
        'Airflow', 'dbt', 'Kafka', 'FastAPI', 'REST API', 'GraphQL',
        'Burp Suite', 'OWASP', 'VAPT', 'SAST', 'DAST', 'SCA', 'SBOM', 'Semgrep', 'Snyk',
        'SIEM', 'SOC', 'SOAR', 'EDR', 'CrowdStrike', 'Sentinel', 'Splunk',
        'ISO 27001', 'SOC 2', 'GDPR', 'HIPAA', 'PCI DSS', 'NIST CSF', 'TPRM', 'DPIA',
        'DMARC', 'DKIM', 'SPF', 'LLM Security', 'AI Governance', 'Medallion Architecture'
    ];

    const SAMPLE_DATA = {
        company: 'Acme Cloud Systems',
        domain: 'acmecloud.example',
        role: 'Cybersecurity & Cloud Engineer',
        level: 'intermediate',
        dns: 'v=spf1 include:_spf.google.com include:spf.protection.outlook.com include:sendgrid.net include:pphosted.com -all\nselector1._domainkey.acmecloud.example\nv=DMARC1; p=reject; rua=mailto:dmarc@acmecloud.example',
        jd: 'We are looking for a Cybersecurity & Cloud Engineer to help secure our cloud infrastructure (GCP, AWS, Azure), automate CI/CD security checks (GitHub Actions, SAST, SCA, Docker), manage IAM and Zero Trust access, and support SOC 2 and ISO 27001 compliance. Hands-on familiarity with Python, SQL, OWASP testing, Terraform, and email authentication (DMARC, DKIM, SPF) is a plus.',
        skills: 'Linux, Git, Python, SQL, AWS, Docker, IAM, OWASP, GitHub Actions'
    };

    const LEVEL_META = {
        fresher: {
            label: 'Fresher / Entry-Level (0–2 yrs)',
            coachRole: 'supportive senior mentor and hiring manager',
            focus: 'core fundamentals, hands-on mini-projects, clear thinking, and willingness to learn',
            qExtra: 'Walk through a college project, lab, or home-lab exercise where you applied a concept from this JD.'
        },
        intermediate: {
            label: 'Intermediate (2–5 yrs)',
            coachRole: 'hands-on engineering manager',
            focus: 'real-world troubleshooting, delivery ownership, and practical architecture trade-offs',
            qExtra: 'Describe a production issue or incident you resolved and what guardrails you added afterward.'
        },
        senior: {
            label: 'Senior / Lead (5+ yrs)',
            coachRole: 'Principal architect and VP of Engineering',
            focus: 'system design at scale, cross-team governance, risk prioritization, and measurable business outcomes',
            qExtra: 'How do you balance delivery speed with security controls, compliance readiness, and stakeholder alignment?'
        }
    };

    const form = document.getElementById('jp-form');
    if (!form) return;

    const elCompany = document.getElementById('jp-company');
    const elDomain = document.getElementById('jp-domain');
    const elRole = document.getElementById('jp-role');
    const elLevel = document.getElementById('jp-level');
    const elDns = document.getElementById('jp-dns');
    const elJd = document.getElementById('jp-jd');
    const elSkills = document.getElementById('jp-skills');

    const results = document.getElementById('jp-results');
    const resultEyebrow = document.getElementById('jp-result-eyebrow');
    const resultTitle = document.getElementById('jp-result-title');
    const scoreNum = document.getElementById('jp-score-num');
    const scoreMeta = document.getElementById('jp-score-meta');
    const meterTrack = document.getElementById('jp-meter-track');
    const meterFill = document.getElementById('jp-meter-fill');
    const dnsChips = document.getElementById('jp-dns-chips');
    const matchChips = document.getElementById('jp-match-chips');
    const gapChips = document.getElementById('jp-gap-chips');
    const questionsEl = document.getElementById('jp-questions');
    const checklistEl = document.getElementById('jp-checklist');
    const checkProgressEl = document.getElementById('jp-check-progress');
    const reconGridEl = document.getElementById('jp-recon-grid');
    const videoGridEl = document.getElementById('jp-video-grid');
    const aiPromptEl = document.getElementById('jp-ai-prompt');
    const tabBtns = document.querySelectorAll('.jp-tab-btn');
    const tabPanels = document.querySelectorAll('.jp-panel');
    const modePills = document.querySelectorAll('.jp-mode-pill');

    let currentMode = 'plan';
    let lastContext = null;

    const activateTab = (tabName) => {
        tabBtns.forEach((btn) => {
            const active = btn.dataset.jpTab === tabName;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        tabPanels.forEach((panel) => {
            panel.hidden = panel.dataset.jpPanel !== tabName;
        });
    };

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => activateTab(btn.dataset.jpTab));
    });

    const buildPrompt = (ctx, mode) => {
        const header = [
            `Act as a ${ctx.levelInfo.coachRole} preparing me for the "${ctx.role}" role at ${ctx.company} (${ctx.domain}).`,
            `Experience level: ${ctx.levelInfo.label}. Focus on ${ctx.levelInfo.focus}.`,
            ctx.dnsHits.length ? `Company tech-stack clues from DKIM/SPF/DMARC DNS records: ${ctx.dnsHits.join('; ')}.` : 'No DNS/DKIM clues provided yet.',
            `My existing skills: ${ctx.skillsText || 'Not specified'}.`,
            `Matched JD skills: ${ctx.matches.join(', ') || 'None'}.`,
            `Gaps to close: ${ctx.gaps.join(', ') || 'None'}.`
        ];
        const taskByMode = {
            plan: `Based on the JD below, create a 7-day focused prep schedule with daily topics, mini hands-on tasks, and 3 smart questions to ask the interviewers.`,
            mock: `Run an interactive mock interview with me for this role. Ask me ONE realistic question at a time (mixing fundamentals, scenarios, and gap areas), wait for my answer, then grade it and suggest how to make it stronger.`,
            pitch: `Write (1) a crisp 45-second "Tell me about yourself" pitch tailored to ${ctx.company}, (2) 3 quantified resume bullet ideas highlighting my matched skills, and (3) a brief note framing how I am closing the gaps.`,
            design: `Give me 2 realistic system-design or troubleshooting scenarios tailored to ${ctx.company}'s stack and this JD, walk through what a strong ${ctx.levelInfo.label} answer covers, and quiz me on trade-offs.`
        };
        return [...header, `${taskByMode[mode] || taskByMode.plan}\n\nJD:\n${ctx.jdText}`].join('\n');
    };

    modePills.forEach((pill) => {
        pill.addEventListener('click', () => {
            currentMode = pill.dataset.jpMode || 'plan';
            modePills.forEach((p) => {
                const active = p === pill;
                p.classList.toggle('is-active', active);
                p.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            if (lastContext && aiPromptEl) {
                aiPromptEl.textContent = buildPrompt(lastContext, currentMode);
            }
        });
    });

    const renderChips = (container, items, cls, emptyMsg) => {
        if (!container) return;
        if (!items.length) {
            const p = document.createElement('p');
            p.className = 'jp-empty';
            p.textContent = emptyMsg;
            container.replaceChildren(p);
            return;
        }
        const nodes = items.map((label) => {
            const span = document.createElement('span');
            span.className = `jp-chip ${cls}`;
            span.textContent = label;
            return span;
        });
        container.replaceChildren(...nodes);
    };

    const escapeWordRegex = (term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const makeLinkCard = (cls, href, icon, title, subtitle) => {
        const a = document.createElement('a');
        a.className = cls;
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        if (icon) {
            const i = document.createElement('span');
            i.className = 'material-symbols-rounded';
            i.setAttribute('aria-hidden', 'true');
            i.textContent = icon;
            a.appendChild(i);
        }
        const wrap = document.createElement('div');
        const st = document.createElement('strong');
        st.textContent = title;
        const sp = document.createElement('span');
        sp.textContent = subtitle;
        wrap.appendChild(st);
        wrap.appendChild(sp);
        a.appendChild(wrap);
        return a;
    };

    const analyze = () => {
        const company = elCompany.value.trim() || 'Target Company';
        const domain = elDomain.value.trim() || 'company domain';
        const role = elRole.value.trim() || 'Target Role';
        const levelKey = elLevel?.value || 'intermediate';
        const levelInfo = LEVEL_META[levelKey] || LEVEL_META.intermediate;
        const dnsText = elDns.value.trim();
        const jdText = elJd.value.trim();
        const skillsText = elSkills.value.trim();

        if (!jdText) {
            elJd.focus();
            return;
        }

        // 1. Detect company stack from DKIM/SPF/DMARC/DNS
        const dnsHits = DNS_SIGNATURES
            .filter((sig) => sig.pattern.test(dnsText))
            .map((sig) => `${sig.name} · ${sig.cat}`);

        // 2. Match skills mentioned in JD vs user's skills (hyphen-safe boundaries so "go-to-market" != "Go" and "Django" != "Go")
        const hasTerm = (haystack, term) => {
            const esc = escapeWordRegex(term);
            return new RegExp(`(?:^|[\\s,;/()|:])${esc}(?:$|[\\s,;/()|:.!?])`, 'i').test(haystack);
        };
        const required = TECH_CATALOG.filter((term) => hasTerm(jdText, term));
        const matches = required.filter((term) => hasTerm(skillsText, term));
        const gaps = required.filter((term) => !hasTerm(skillsText, term));

        const score = required.length ? Math.round((matches.length / required.length) * 100) : null;

        resultEyebrow.textContent = `${company} (${domain}) · ${levelInfo.label}`;
        resultTitle.textContent = `${role} — Readiness Snapshot`;
        scoreNum.textContent = score === null ? '—' : `${score}%`;
        meterTrack.setAttribute('aria-valuenow', String(score ?? 0));
        meterFill.style.transform = `scaleX(${(score ?? 0) / 100})`;
        scoreMeta.textContent = required.length
            ? `Matched ${matches.length} of ${required.length} detected skills from the JD, plus ${dnsHits.length} DKIM/DNS vendor signals. Tailored for ${levelInfo.label}.`
            : `No standard catalog terms detected — use the Personalized Prompt tab for a custom deep-dive.`;

        renderChips(dnsChips, dnsHits, 'jp-chip-dns', 'Paste SPF, DKIM, or DMARC records above to infer email, cloud, SSO, and security vendors.');
        renderChips(matchChips, matches, 'jp-chip-match', 'Add your current skills above to highlight overlapping strengths.');
        renderChips(gapChips, gaps, 'jp-chip-gap', 'No major keyword gaps detected — focus on fundamentals, examples, and clear communication.');

        // 3. Build targeted interview questions for selected level
        const qItems = [
            ['Role Fundamentals', `Explain how your strengths in ${matches.slice(0, 3).join(', ') || 'your core area'} help you succeed as a ${levelInfo.label} ${role} at ${company}.`],
            ['Gap Deep-Dive', gaps.length ? `How would you ramp up quickly on ${gaps.slice(0, 3).join(', ')} using hands-on labs or small practice projects?` : 'Which past project best demonstrates your impact and problem-solving approach?'],
            ['Operational Signals', dnsHits.length ? `Their DNS/DKIM suggests ${dnsHits.slice(0, 2).map((x) => x.split(' · ')[0]).join(' and ')}. Be ready to discuss SSO, email hardening (DMARC/DKIM/SPF), and vendor integration.` : 'Prepare questions about their team workflow, tooling stack, and how success is measured in the first 90 days.'],
            ['Level-Specific Scenario', levelInfo.qExtra]
        ];
        questionsEl.replaceChildren(...qItems.map(([head, body]) => {
            const li = document.createElement('li');
            const strong = document.createElement('strong');
            strong.textContent = `${head}: `;
            li.appendChild(strong);
            li.appendChild(document.createTextNode(body));
            return li;
        }));

        // 4. Interactive preparation checklist (keyed by step text so stale indexes never leak)
        const checkSteps = [
            `Prepare 2 clear STAR stories mapped to ${matches.slice(0, 2).join(' & ') || 'the core role responsibilities'}.`,
            gaps.length ? `Study fundamentals & build a quick practice note for: ${gaps.slice(0, 4).join(', ')}.` : `Deepen your examples around ${levelInfo.focus}.`,
            dnsHits.length ? `Review ${company}'s stack clues (${dnsHits.slice(0, 3).map((x) => x.split(' · ')[0]).join(', ')}) and how they fit the role.` : `Check public DNS / SPF / DKIM records for ${domain} to understand their SaaS & cloud footprint.`,
            `Draft 3 thoughtful questions for the interviewers tailored to a ${levelInfo.label} hire.`
        ];
        const storageKey = `jp-checks-${levelKey}-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { saved = {}; }

        const updateProgress = () => {
            if (!checkProgressEl) return;
            const doneCount = checkSteps.filter((s) => Boolean(saved[s])).length;
            checkProgressEl.textContent = `${doneCount} / ${checkSteps.length} done`;
        };

        checklistEl.replaceChildren(...checkSteps.map((step) => {
            const li = document.createElement('li');
            const label = document.createElement('label');
            const checked = Boolean(saved[step]);
            label.className = 'jp-check-item' + (checked ? ' is-done' : '');
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = checked;
            cb.addEventListener('change', () => {
                label.classList.toggle('is-done', cb.checked);
                saved[step] = cb.checked;
                try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* ignore */ }
                updateProgress();
            });
            const span = document.createElement('span');
            span.textContent = step;
            label.appendChild(cb);
            label.appendChild(span);
            li.appendChild(label);
            return li;
        }));
        updateProgress();

        // 5. Company Research & Public Recon Links
        if (reconGridEl) {
            const qCompany = encodeURIComponent(company);
            const qDomain = encodeURIComponent(domain);
            const qRole = encodeURIComponent(`${company} ${role} interview questions`);
            const qTech = encodeURIComponent(`"${company}" engineering blog tech stack`);
            const reconCards = [
                makeLinkCard('jp-recon-card', `https://mxtoolbox.com/SuperTool.aspx?action=spf%3a${qDomain}&run=toolpage`, 'dns', 'Inspect SPF / DNS Records', `Look up live mail & cloud records for ${domain}`),
                makeLinkCard('jp-recon-card', `https://www.google.com/search?q=${qTech}`, 'article', 'Engineering Blog & Stack', `Search public architecture & tooling posts from ${company}`),
                makeLinkCard('jp-recon-card', `https://www.google.com/search?q=${qRole}`, 'forum', 'Interview Experiences', `Find common questions asked for ${role} at ${company}`),
                makeLinkCard('jp-recon-card', `https://www.linkedin.com/search/results/people/?keywords=${qCompany}%20${encodeURIComponent(role)}`, 'group', 'Find Team Peers on LinkedIn', `Explore who currently works in similar roles at ${company}`)
            ];
            reconGridEl.replaceChildren(...reconCards);
        }

        // 6. Tailored Video Guides & Practice Labs
        if (videoGridEl) {
            const videoTopics = [
                {
                    tag: 'Core Role Prep',
                    title: `${role} — Interview Walkthrough`,
                    desc: `Targeted video walkthroughs for ${levelInfo.label} candidates.`,
                    href: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${role} interview questions ${levelKey}`)}`
                },
                ...(gaps.slice(0, 2).map((gap) => ({
                    tag: 'Gap Closer',
                    title: `Learn ${gap} Fast (Crash Course)`,
                    desc: `High-signal tutorials to close this JD skill gap quickly.`,
                    href: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${gap} crash course tutorial interview`)}`
                }))),
                {
                    tag: 'Hands-On Academy',
                    title: 'CyberSkills Academy (Free 12-Week Path)',
                    desc: 'Interactive modules, labs, and guided exercises for AppSec, CodeSec, CloudSec & GRC.',
                    href: 'https://learning.chinmaydhok.com/'
                }
            ];
            videoGridEl.replaceChildren(...videoTopics.map((v) => {
                const a = document.createElement('a');
                a.className = 'jp-video-card';
                a.href = v.href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                const tag = document.createElement('span');
                tag.className = 'jp-video-tag';
                const ic = document.createElement('span');
                ic.className = 'material-symbols-rounded';
                ic.setAttribute('aria-hidden', 'true');
                ic.textContent = v.tag === 'Hands-On Academy' ? 'school' : 'play_circle';
                tag.appendChild(ic);
                tag.appendChild(document.createTextNode(v.tag));
                const st = document.createElement('strong');
                st.textContent = v.title;
                const p = document.createElement('p');
                p.textContent = v.desc;
                a.appendChild(tag);
                a.appendChild(st);
                a.appendChild(p);
                return a;
            }));
        }

        // 7. Personalized AI Coaching Prompt
        lastContext = { company, domain, role, levelInfo, dnsHits, jdText, skillsText, matches, gaps };
        if (aiPromptEl) aiPromptEl.textContent = buildPrompt(lastContext, currentMode);

        activateTab('overview');
        results.hidden = false;
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        analyze();
    });

    document.getElementById('jp-load-sample')?.addEventListener('click', () => {
        elCompany.value = SAMPLE_DATA.company;
        elDomain.value = SAMPLE_DATA.domain;
        elRole.value = SAMPLE_DATA.role;
        if (elLevel) elLevel.value = SAMPLE_DATA.level;
        elDns.value = SAMPLE_DATA.dns;
        elJd.value = SAMPLE_DATA.jd;
        if (!elSkills.value.trim()) elSkills.value = SAMPLE_DATA.skills;
        analyze();
    });

    document.getElementById('jp-clear')?.addEventListener('click', () => {
        elCompany.value = '';
        elDomain.value = '';
        elRole.value = '';
        elDns.value = '';
        elJd.value = '';
        const status = document.getElementById('jp-dns-status');
        if (status) status.textContent = '';
        results.hidden = true;
    });

    const fetchDnsBtn = document.getElementById('jp-fetch-dns');
    const dnsStatusEl = document.getElementById('jp-dns-status');
    const queryDoh = async (name, type, signal) => {
        const url = `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`;
        const res = await fetch(url, { signal, headers: { Accept: 'application/dns-json' } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        return (json.Answer || [])
            .filter((a) => a.type === 16 && typeof a.data === 'string')
            .map((a) => a.data.replace(/^"|"$/g, '').replace(/"\s+"/g, ''));
    };

    fetchDnsBtn?.addEventListener('click', async () => {
        const raw = (elDomain?.value || '').trim().toLowerCase()
            .replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/\.$/, '');
        if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(raw)) {
            if (dnsStatusEl) dnsStatusEl.textContent = 'Enter a valid Company Domain above first (e.g. chinmaydhok.com).';
            elDomain?.focus();
            return;
        }
        elDomain.value = raw;
        fetchDnsBtn.disabled = true;
        if (dnsStatusEl) dnsStatusEl.textContent = `Querying TXT & _dmarc.${raw}...`;
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 8000);
        try {
            const [txtRecs, dmarcRecs] = await Promise.all([
                queryDoh(raw, 'TXT', ctrl.signal),
                queryDoh(`_dmarc.${raw}`, 'TXT', ctrl.signal)
            ]);
            const lines = [];
            txtRecs.forEach((r) => lines.push(r));
            dmarcRecs.forEach((r) => lines.push(`_dmarc.${raw}: ${r}`));
            if (lines.length) {
                elDns.value = lines.join('\n');
                if (dnsStatusEl) dnsStatusEl.textContent = `Fetched ${txtRecs.length} TXT & ${dmarcRecs.length} DMARC record(s).`;
            } else {
                if (dnsStatusEl) dnsStatusEl.textContent = `No public TXT/DMARC records returned for ${raw}.`;
            }
        } catch (err) {
            if (dnsStatusEl) {
                dnsStatusEl.textContent = err && err.name === 'AbortError'
                    ? 'DNS lookup timed out (8s). Please retry.'
                    : 'Live DNS lookup failed. Check connection or paste TXT records manually.';
            }
        } finally {
            window.clearTimeout(timer);
            fetchDnsBtn.disabled = false;
        }
    });
})();
