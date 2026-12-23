/* ==========================================================================
   Job Prep & Role Intelligence Studio — Client-Side Engine
   100% local, zero inline JS, strict CSP compatible, safe DOM APIs only.
   ========================================================================== */

(() => {
    'use strict';

    const DNS_SIGNATURES = [
        { pattern: /_spf\.google\.com|google-site-verification|gappssmtp/i, name: 'Google Workspace / GCP', cat: 'Cloud & Email' },
        { pattern: /protection\.outlook\.com|selector[12]\._domainkey|microsoft|ms=/i, name: 'Microsoft 365 / Entra ID', cat: 'Identity & Email' },
        { pattern: /amazonses\.com|aws|cloudfront|route53/i, name: 'AWS / Amazon SES', cat: 'Cloud & Email' },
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
        company: 'Northstar Risk Analytics',
        domain: 'northstarrisk.example',
        role: 'Senior Security & Data Platform Engineer',
        dns: 'v=spf1 include:_spf.google.com include:spf.protection.outlook.com include:sendgrid.net include:pphosted.com -all\nselector1._domainkey.northstarrisk.example\nv=DMARC1; p=reject; rua=mailto:dmarc@northstarrisk.example',
        jd: 'We are looking for a Senior Security & Data Platform Engineer to secure our multi-cloud (GCP, Azure) and modern data stack (PySpark, Databricks, SQL, FastAPI, Airflow, Medallion Architecture). Responsibilities include Zero Trust IAM, Terraform IaC hardening, CI/CD security gates (GitHub Actions, SAST, SCA, SBOM), OWASP API testing, SOC 2 and ISO 27001 compliance readiness, TPRM vendor assessments, and email authentication governance (DMARC, DKIM, SPF).'
    };

    const form = document.getElementById('jp-form');
    if (!form) return;

    const elCompany = document.getElementById('jp-company');
    const elDomain = document.getElementById('jp-domain');
    const elRole = document.getElementById('jp-role');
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
    const aiPromptEl = document.getElementById('jp-ai-prompt');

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

    const analyze = () => {
        const company = elCompany.value.trim() || 'Target Company';
        const domain = elDomain.value.trim() || 'company domain';
        const role = elRole.value.trim() || 'Target Role';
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

        // 2. Match skills mentioned in JD vs user's skills
        const required = TECH_CATALOG.filter((term) => new RegExp(`\\b${escapeWordRegex(term)}\\b`, 'i').test(jdText));
        const userLower = skillsText.toLowerCase();
        const matches = required.filter((term) => userLower.includes(term.toLowerCase()));
        const gaps = required.filter((term) => !userLower.includes(term.toLowerCase()));

        const score = required.length ? Math.round((matches.length / required.length) * 100) : 70;

        resultEyebrow.textContent = `${company} (${domain})`;
        resultTitle.textContent = `${role} — Readiness Snapshot`;
        scoreNum.textContent = `${score}%`;
        meterTrack.setAttribute('aria-valuenow', String(score));
        meterFill.style.width = `${score}%`;
        scoreMeta.textContent = required.length
            ? `Matched ${matches.length} of ${required.length} detected technologies/frameworks from the JD, plus ${dnsHits.length} DKIM/DNS vendor signals.`
            : `No standard catalog terms detected — use the AI coaching prompt below for a custom deep-dive.`;

        renderChips(dnsChips, dnsHits, 'jp-chip-dns', 'Paste SPF, DKIM, or DMARC records above to infer email, cloud, SSO, and security vendors.');
        renderChips(matchChips, matches, 'jp-chip-match', 'Add your skills above to highlight overlapping strengths.');
        renderChips(gapChips, gaps, 'jp-chip-gap', 'No major keyword gaps detected — focus on system design depth and metrics.');

        // 3. Build targeted interview questions
        const qItems = [
            ['Architecture & Stack', `Walk through how you would design a secure ${role} workflow at ${company}, incorporating ${matches.slice(0, 3).join(', ') || 'their core platform'}.`],
            ['Gap Deep-Dive', gaps.length ? `How would you ramp up quickly on ${gaps.slice(0, 3).join(', ')} using hands-on labs or sandbox proofs of concept?` : 'Which past architecture decision had the biggest measurable impact on risk reduction or latency?'],
            ['Operational Signals', dnsHits.length ? `Their DNS/DKIM suggests ${dnsHits.slice(0, 2).map((x) => x.split(' · ')[0]).join(' and ')}. Be ready to discuss SSO, email hardening (DMARC/DKIM/SPF), and vendor risk integration.` : 'Prepare questions about their identity provider, CI/CD release gates, and incident response SLAs.'],
            ['Compliance & Trade-offs', `How do you balance delivery speed with security controls and audit readiness for a team like ${company}?`]
        ];
        questionsEl.replaceChildren(...qItems.map(([head, body]) => {
            const li = document.createElement('li');
            const strong = document.createElement('strong');
            strong.textContent = `${head}: `;
            li.appendChild(strong);
            li.appendChild(document.createTextNode(body));
            return li;
        }));

        // 4. Interactive preparation checklist
        const checkSteps = [
            `Map your top 2 STAR stories directly to ${matches.slice(0, 2).join(' & ') || 'the role core responsibilities'}.`,
            gaps.length ? `Study core concepts & trade-offs for: ${gaps.slice(0, 4).join(', ')}.` : 'Review advanced system-design trade-offs and failure modes for the JD.',
            dnsHits.length ? `Verify ${company}'s stack clues (${dnsHits.slice(0, 3).map((x) => x.split(' · ')[0]).join(', ')}) and prepare 1–2 relevant integration points.` : `Check public DNS / SPF / DKIM records for ${domain} to understand their SaaS & cloud footprint.`,
            `Draft 3 sharp questions for the hiring manager about ${company}'s roadmap, security/data maturity, and 90-day success metrics.`
        ];
        const storageKey = `jp-checks-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { saved = {}; }

        checklistEl.replaceChildren(...checkSteps.map((step, idx) => {
            const li = document.createElement('li');
            const label = document.createElement('label');
            label.className = 'jp-check-item' + (saved[idx] ? ' is-done' : '');
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = Boolean(saved[idx]);
            cb.addEventListener('change', () => {
                label.classList.toggle('is-done', cb.checked);
                saved[idx] = cb.checked;
                try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* ignore */ }
            });
            const span = document.createElement('span');
            span.textContent = step;
            label.appendChild(cb);
            label.appendChild(span);
            li.appendChild(label);
            return li;
        }));

        // 5. Copyable AI coaching prompt
        const promptParts = [
            `Act as a Principal hiring manager preparing me for the "${role}" role at ${company} (${domain}).`,
            dnsHits.length ? `Company tech-stack clues from DKIM/SPF/DMARC DNS records: ${dnsHits.join('; ')}.` : 'No DNS/DKIM clues provided yet.',
            `My existing skills: ${skillsText || 'Not specified'}.`,
            `Matched JD skills: ${matches.join(', ') || 'None'}.`,
            `Gaps to close: ${gaps.join(', ') || 'None'}.`,
            `Based on the JD below, give me: (1) a 7-day focused prep schedule, (2) 5 realistic technical + scenario interview questions with strong answer outlines, and (3) smart questions to ask the interviewers.\n\nJD:\n${jdText}`
        ];
        aiPromptEl.textContent = promptParts.join('\n');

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
        elDns.value = SAMPLE_DATA.dns;
        elJd.value = SAMPLE_DATA.jd;
        analyze();
    });

    document.getElementById('jp-clear')?.addEventListener('click', () => {
        elCompany.value = '';
        elDomain.value = '';
        elRole.value = '';
        elDns.value = '';
        elJd.value = '';
        results.hidden = true;
    });
})();
