/* ==========================================================================
   Everyday Cyber Safety Check — 100% Client-Side, Strict CSP, Zero Tracking
   Stores only optional progress & fixed flags under localStorage cd_cyber_safety_v1
   ========================================================================== */
(() => {
    'use strict';

    const STORAGE_SLOT = 'cd_cyber_safety_v1';
    const CIRCUMFERENCE = 2 * Math.PI * 64; // 402.12

    const PILLARS = [
        {
            id: 'banking',
            title: 'Banking, UPI & Cards',
            shortLabel: 'Banking & UPI',
            sub: 'Stop instant payment traps & unauthorized card charges',
            icon: 'account_balance_wallet',
            color: 'var(--c-code)',
            questions: [
                {
                    id: 'upi-pin',
                    title: 'Never enter your UPI PIN to "receive" money',
                    detail: 'Real refunds, prizes, or buyer payments NEVER ask you to approve a collect request, scan a QR code, or type your UPI PIN.',
                    fix: 'Always remember the golden rule: PIN = Money Leaving Your Account. Decline unknown collect requests and block the sender.',
                    path: 'PhonePe / GPay / Paytm → Decline Collect Request → Report Scam'
                },
                {
                    id: 'card-limits',
                    title: 'Card spending limits & instant alerts are ON',
                    detail: 'Capping daily online/tap-to-pay spend and disabling unused international usage drastically limits damage from a leaked card.',
                    fix: 'Open your banking app, turn ON SMS/push transaction alerts, switch off international payments unless travelling, and set a sensible daily limit.',
                    path: 'Bank App → Cards → Manage Controls / Limits → Save'
                },
                {
                    id: 'kyc-calls',
                    title: 'Zero OTPs or screen-sharing for "bank support"',
                    detail: 'Scammers call claiming your account is blocked or KYC expired and push you to share an OTP or install AnyDesk/TeamViewer.',
                    fix: 'Hang up immediately and call the official helpline printed on the back of your card. Never share an OTP or install remote-access apps.',
                    path: 'Rule: No bank employee ever needs your OTP or screen share'
                }
            ]
        },
        {
            id: 'social',
            title: 'WhatsApp & Social Media',
            shortLabel: 'WhatsApp & Social',
            sub: 'Prevent account takeovers, impersonation & hacked-friend links',
            icon: 'chat',
            color: 'var(--c-cloud)',
            questions: [
                {
                    id: 'wa-pin',
                    title: 'WhatsApp Two-Step Verification PIN is enabled',
                    detail: 'Without a 6-digit PIN, anyone who tricks you into sharing a 6-digit SMS code can lock you out and message your family for money.',
                    fix: 'Turn on WhatsApp Two-Step Verification with a memorable 6-digit PIN (different from your ATM PIN) plus your recovery email.',
                    path: 'WhatsApp → Settings → Account → Two-step verification'
                },
                {
                    id: 'friend-links',
                    title: 'Verify weird links from friends before clicking',
                    detail: '"Is that you in this video?", "Vote for my child", or "Free voucher" links often hijack your account when you type your login or OTP.',
                    fix: 'Pause and call or text the friend on a separate channel before opening unexpected links or typing any code.',
                    path: 'Habit: Never log in from a link sent inside a chat message'
                },
                {
                    id: 'social-privacy',
                    title: 'Profile privacy & stranger group limits are locked',
                    detail: 'Public phone numbers, birthdates, and open group-add settings make targeting you with investment or phishing scams easy.',
                    fix: 'Restrict WhatsApp "Groups" and "Last seen / About" to My Contacts, and review privacy & login activity on Instagram/Facebook.',
                    path: 'WhatsApp → Settings → Privacy → Groups → My Contacts'
                }
            ]
        },
        {
            id: 'accounts',
            title: 'Passwords, Email & Devices',
            shortLabel: 'Passwords & 2FA',
            sub: 'Protect your master email key and lock down your phone/laptop',
            icon: 'passkey',
            color: 'var(--c-ai)',
            questions: [
                {
                    id: 'email-2fa',
                    title: 'Primary email has 2-Step Verification (App or Passkey)',
                    detail: 'Your Gmail, Outlook, or Apple ID can reset almost every other password you own — it is the master key to your digital life.',
                    fix: 'Enable 2-Step Verification using a Passkey or authenticator app (stronger than SMS) and save backup codes offline.',
                    path: 'Google Account → Security → 2-Step Verification / Passkeys'
                },
                {
                    id: 'unique-pw',
                    title: 'Unique passwords via a built-in password manager',
                    detail: 'Reusing one password across shopping, email, and banking means one leaked website exposes everything else.',
                    fix: 'Use Apple Passwords, Google Password Manager, or Bitwarden to generate unique 12+ character passwords — start with email and banking.',
                    path: 'Browser / Phone Settings → Passwords → Change reused logins'
                },
                {
                    id: 'device-lock',
                    title: 'Strong screen lock, auto-updates & Find My Device ON',
                    detail: 'Automatic updates patch real-world attacks, and Find My Device lets you remotely lock or erase a lost/stolen phone.',
                    fix: 'Use a 6+ digit PIN or biometric lock, turn on automatic OS/app updates, and confirm Find My Device / Find My iPhone is active.',
                    path: 'Phone Settings → Security & Privacy → Updates & Find My Device'
                }
            ]
        },
        {
            id: 'scams',
            title: 'Phone Scams, "Digital Arrest" & AI',
            shortLabel: 'Scam & AI Shield',
            sub: 'Spot high-pressure video calls, voice clones & malicious apps',
            icon: 'shield_lock',
            color: 'var(--c-app)',
            questions: [
                {
                    id: 'digital-arrest',
                    title: 'Know that "Digital Arrest" calls are 100% fake',
                    detail: 'Scammers pretend to be police, CBI, customs, or courier agents on video calls demanding money to "clear your name".',
                    fix: 'Real law enforcement never conducts arrests over WhatsApp/Skype or demands "verification transfers". Disconnect and tell a trusted family member.',
                    path: 'Golden rule: Disconnect immediately · Call 1930 / official police'
                },
                {
                    id: 'ai-voice',
                    title: 'Family callback rule for urgent AI voice/video calls',
                    detail: 'AI can clone a relative\'s voice from short social clips to fake an emergency asking for instant cash transfers.',
                    fix: 'Hang up, call the person back on their saved number, and agree on a simple family safe word for real emergencies.',
                    path: 'Family step: Share a 2-word code phrase at dinner tonight'
                },
                {
                    id: 'apk-wifi',
                    title: 'Never install chat-sent .apk files or bank on open Wi-Fi',
                    detail: 'Fake "wedding invite", "traffic challan", or "bank update" .apk files secretly steal OTPs and take over your phone.',
                    fix: 'Install apps strictly from Google Play Store or Apple App Store, keep Google Play Protect ON, and use mobile data for banking outside home.',
                    path: 'Play Store → Profile → Play Protect → Turn ON scanning'
                }
            ]
        }
    ];

    const ALL_QUESTIONS = PILLARS.flatMap((p) => p.questions.map((q) => ({ ...q, pillarId: p.id, pillarTitle: p.shortLabel, color: p.color })));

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

    const isPlainObj = (v) => Boolean(v && typeof v === 'object' && !Array.isArray(v));

    const loadState = () => {
        try {
            const raw = localStorage.getItem(STORAGE_SLOT);
            if (!raw) return { lang: 'en', name: '', answers: {}, fixed: {} };
            const parsed = JSON.parse(raw);
            return {
                lang: (parsed?.lang === 'mr' || parsed?.lang === 'hi') ? parsed.lang : 'en',
                name: typeof parsed?.name === 'string' ? parsed.name.slice(0, 60) : '',
                answers: isPlainObj(parsed?.answers) ? parsed.answers : {},
                fixed: isPlainObj(parsed?.fixed) ? parsed.fixed : {}
            };
        } catch {
            return { lang: 'en', name: '', answers: {}, fixed: {} };
        }
    };

    const saveState = () => {
        try {
            localStorage.setItem(STORAGE_SLOT, JSON.stringify(state));
        } catch {}
    };

    let state = loadState();

    const t = () => (state.lang !== 'en' && window.CS_I18N && window.CS_I18N[state.lang]) || null;
    const pText = (pillar) => {
        const dict = t();
        return (dict && dict.pillars && dict.pillars[pillar.id]) || { title: pillar.title, short: pillar.shortLabel, sub: pillar.sub };
    };
    const qText = (q) => {
        const dict = t();
        return (dict && dict.questions && dict.questions[q.id]) || { title: q.title, detail: q.detail, fix: q.fix, path: q.path };
    };

    const effectiveValue = (qId) => {
        if (state.fixed[qId]) return 'safe';
        return state.answers[qId] || null;
    };

    const scoreForVal = (val) => (val === 'safe' ? 100 : val === 'partial' ? 50 : val === 'risk' ? 0 : null);

    const computeSummary = () => {
        let answeredCount = 0;
        let totalScore = 0;
        const pillarStats = PILLARS.map((p) => {
            let pCount = 0;
            let pSum = 0;
            p.questions.forEach((q) => {
                const sc = scoreForVal(effectiveValue(q.id));
                if (sc !== null) {
                    pCount += 1;
                    pSum += sc;
                    answeredCount += 1;
                    totalScore += sc;
                }
            });
            return {
                id: p.id,
                label: pText(p).short,
                color: p.color,
                answered: pCount,
                total: p.questions.length,
                pct: pCount ? Math.round(pSum / pCount) : null
            };
        });
        const overall = answeredCount ? Math.round(totalScore / ALL_QUESTIONS.length) : null;
        return { answeredCount, overall, pillarStats };
    };

    const tierForScore = (score, count) => {
        const d = t();
        if (!count) return { label: d ? d.startChecking : 'Start checking', color: 'var(--primary)' };
        if (count < ALL_QUESTIONS.length) return { label: d ? d.inProgress(count, ALL_QUESTIONS.length) : `In progress (${count}/${ALL_QUESTIONS.length})`, color: 'var(--primary)' };
        if (score >= 85) return { label: d ? d.tierGuardian : 'Cyber-Ready Guardian', color: 'var(--c-code)' };
        if (score >= 65) return { label: d ? d.tierSolid : 'Solid Foundation', color: 'var(--c-cloud)' };
        if (score >= 40) return { label: d ? d.tierQuick : 'Quick Wins Waiting', color: 'var(--c-grc)' };
        return { label: d ? d.tierTuneUp : 'Priority Tune-Up', color: 'var(--c-app)' };
    };

    const pillarsContainer = document.getElementById('cs-pillars-container');
    const scoreValueEl = document.getElementById('cs-score-value');
    const scoreSubEl = document.getElementById('cs-score-sub');
    const tierLabelEl = document.getElementById('cs-tier-label');
    const progressPillEl = document.getElementById('cs-progress-pill');
    const gaugeFillEl = document.getElementById('cs-gauge-fill');
    const pillarBarsEl = document.getElementById('cs-pillar-bars');
    const fixListEl = document.getElementById('cs-fix-list');
    const fixCountEl = document.getElementById('cs-fix-count');
    const shareBtn = document.getElementById('cs-share-btn');
    const printBtn = document.getElementById('cs-print-btn');
    const nameInput = document.getElementById('cs-participant-name');
    const optinCheck = document.getElementById('cs-optin-save');
    const saveCloudBtn = document.getElementById('cs-save-cloud-btn');
    const saveCloudLabel = document.getElementById('cs-save-cloud-label');
    const saveStatus = document.getElementById('cs-save-status');
    const shareLabel = document.getElementById('cs-share-label');
    const askAegisBtn = document.getElementById('cs-ask-aegis-btn');
    const resetBtn = document.getElementById('cs-reset-btn');

    const renderScoreAndFixes = () => {
        const { answeredCount, overall, pillarStats } = computeSummary();
        const tier = tierForScore(overall || 0, answeredCount);

        const d = t();
        if (progressPillEl) progressPillEl.textContent = `${answeredCount} / ${ALL_QUESTIONS.length} ${d ? d.checkedWord : 'checked'}`;
        if (tierLabelEl) {
            tierLabelEl.textContent = tier.label;
            tierLabelEl.style.color = answeredCount ? tier.color : '';
        }
        if (scoreValueEl) scoreValueEl.textContent = overall !== null ? String(overall) : '—';
        if (scoreSubEl) scoreSubEl.textContent = overall !== null ? (answeredCount < ALL_QUESTIONS.length ? (d ? d.scoreSoFar : 'score so far') : (d ? d.scoreOutOf : 'out of 100')) : (d ? d.scoreOutOf : 'out of 100');
        if (gaugeFillEl) {
            const pct = overall !== null ? overall / 100 : 0;
            gaugeFillEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - pct));
            gaugeFillEl.style.stroke = tier.color;
        }

        if (pillarBarsEl) {
            pillarBarsEl.replaceChildren(
                ...pillarStats.map((ps) => {
                    const row = el('div', { class: 'cs-bar-row' });
                    const meta = el('div', { class: 'cs-bar-meta' });
                    meta.append(
                        el('strong', {}, ps.label),
                        el('span', { class: 'cs-bar-pct' }, ps.pct !== null ? `${ps.pct}%` : `${ps.answered}/${ps.total}`)
                    );
                    const track = el('div', { class: 'cs-bar-track' });
                    const fill = el('div', { class: 'cs-bar-fill' });
                    fill.style.width = `${ps.pct !== null ? ps.pct : 0}%`;
                    fill.style.background = ps.color;
                    track.appendChild(fill);
                    row.append(meta, track);
                    return row;
                })
            );
        }

        // Update pillar header badges
        pillarStats.forEach((ps) => {
            const badge = document.getElementById(`cs-badge-${ps.id}`);
            if (badge) badge.textContent = ps.pct !== null ? `${ps.pct}% · ${ps.answered}/${ps.total}` : `${ps.answered}/${ps.total}`;
        });

        // Personalized 2-minute fix checklist (items originally marked partial or risk)
        if (fixListEl && fixCountEl) {
            const gaps = ALL_QUESTIONS.filter((q) => state.answers[q.id] === 'risk' || state.answers[q.id] === 'partial');
            const remaining = gaps.filter((q) => !state.fixed[q.id]).length;

            if (!answeredCount) {
                fixCountEl.textContent = d ? d.fixAnswerAbove : 'Answer questions above';
                const empty = el('div', { class: 'cs-fix-empty' });
                empty.append(
                    el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'checklist'),
                    el('span', {}, d ? d.fixEmptyPrompt : 'Tap any answer above to build your personalized 2-minute fix checklist. Only items you want to strengthen will appear here.')
                );
                fixListEl.replaceChildren(empty);
            } else if (!gaps.length) {
                fixCountEl.textContent = d ? d.fixNoneNeeded : '0 fixes needed';
                const empty = el('div', { class: 'cs-fix-empty' });
                empty.append(
                    el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'verified_user'),
                    el('span', {}, d ? d.fixAllGood : 'Awesome work! You marked every checked habit as Protected. Share this check with a parent or friend to help protect them too.')
                );
                fixListEl.replaceChildren(empty);
            } else {
                fixCountEl.textContent = remaining ? (d ? d.fixLeft(remaining) : `${remaining} quick fix${remaining === 1 ? '' : 'es'} left`) : (d ? d.fixAllDone : 'All fixes completed!');
                // Sort unfixed risks first, then partials, then fixed items
                const sorted = gaps.slice().sort((a, b) => {
                    const fa = state.fixed[a.id] ? 2 : (state.answers[a.id] === 'risk' ? 0 : 1);
                    const fb = state.fixed[b.id] ? 2 : (state.answers[b.id] === 'risk' ? 0 : 1);
                    return fa - fb;
                });

                fixListEl.replaceChildren(
                    ...sorted.map((q) => {
                        const isFixed = Boolean(state.fixed[q.id]);
                        const isRisk = state.answers[q.id] === 'risk';
                        const qt = qText(q);
                        const plObj = PILLARS.find((pp) => pp.id === q.pillarId);
                        const pShort = plObj ? pText(plObj).short : q.pillarTitle;
                        const card = el('article', { class: `cs-fix-card${isFixed ? ' is-fixed' : ''}` });
                        const sev = el(
                            'span',
                            { class: `cs-fix-severity ${isFixed ? 'is-done' : isRisk ? 'is-risk' : 'is-partial'}` },
                            isFixed ? (d ? d.sevFixed : 'Fixed ✓') : (isRisk ? (d ? d.sevHigh : 'High impact') : (d ? d.sevQuick : 'Quick win'))
                        );
                        const body = el('div', { class: 'cs-fix-body' });
                        body.append(
                            el('h3', {}, `${pShort}: ${qt.title}`),
                            el('p', {}, qt.fix),
                            el('span', { class: 'cs-fix-path' }, qt.path)
                        );
                        const btn = el('button', { type: 'button', class: 'cs-fix-toggle' }, isFixed ? (d ? d.btnUndo : 'Undo') : (d ? d.btnMarkFixed : 'Mark Fixed ✓'));
                        btn.addEventListener('click', () => {
                            if (state.fixed[q.id]) delete state.fixed[q.id];
                            else state.fixed[q.id] = true;
                            saveState();
                            syncQuestionSelections();
                            renderScoreAndFixes();
                        });
                        card.append(sev, body, btn);
                        return card;
                    })
                );
            }
        }
    };

    const renderQuestions = () => {
        if (!pillarsContainer) return;
        let qCounter = 0;
        const nodes = PILLARS.map((pillar) => {
            const group = el('section', { id: `pillar-${pillar.id}`, class: 'cs-pillar-group' });
            group.style.setProperty('--cs-accent', pillar.color);

            const head = el('div', { class: 'cs-pillar-group-head' });
            const headLeft = el('div', { class: 'cs-pillar-head-left' });
            const pt = pText(pillar);
            const tile = el('span', { class: 'cs-pillar-icon-tile', 'aria-hidden': 'true' });
            tile.appendChild(el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, pillar.icon));
            const titles = el('div');
            titles.append(el('h2', { class: 'cs-pillar-title' }, pt.title), el('p', { class: 'cs-pillar-sub' }, pt.sub));
            headLeft.append(tile, titles);
            head.append(headLeft, el('span', { id: `cs-badge-${pillar.id}`, class: 'cs-pillar-badge' }, `0/${pillar.questions.length}`));

            const qList = el('div', { class: 'cs-q-list' });
            const d = t();
            pillar.questions.forEach((q) => {
                qCounter += 1;
                const qt = qText(q);
                const item = el('div', { class: 'cs-q-item' });
                const qHead = el('div', { class: 'cs-q-head' });
                const copy = el('div', { class: 'cs-q-copy' });
                copy.append(el('h3', {}, qt.title), el('p', {}, qt.detail));
                qHead.append(el('span', { class: 'cs-q-num' }, String(qCounter).padStart(2, '0')), copy);

                const curVal = effectiveValue(q.id);
                const opts = el('div', { class: 'cs-opt-row', role: 'group', 'aria-label': qt.title });
                [
                    { val: 'safe', label: d ? d.optSafe : '✅ Protected' },
                    { val: 'partial', label: d ? d.optPartial : '⚠️ Not sure / Partly' },
                    { val: 'risk', label: d ? d.optRisk : '🔴 Needs a fix' }
                ].forEach((opt) => {
                    const selected = curVal === opt.val;
                    const btn = el(
                        'button',
                        {
                            type: 'button',
                            class: `cs-opt-btn${selected ? ' is-selected' : ''}`,
                            'data-q-id': q.id,
                            'data-val': opt.val,
                            'aria-pressed': selected ? 'true' : 'false'
                        },
                        opt.label
                    );
                    btn.addEventListener('click', () => {
                        state.answers[q.id] = opt.val;
                        if (opt.val !== 'safe') delete state.fixed[q.id];
                        saveState();
                        syncQuestionSelections();
                        renderScoreAndFixes();
                    });
                    opts.appendChild(btn);
                });

                item.append(qHead, opts);
                qList.appendChild(item);
            });

            group.append(head, qList);
            return group;
        });

        pillarsContainer.replaceChildren(...nodes);
    };

    const syncQuestionSelections = () => {
        if (!pillarsContainer) return;
        pillarsContainer.querySelectorAll('.cs-opt-btn').forEach((btn) => {
            const qId = btn.dataset.qId;
            const val = btn.dataset.val;
            const selected = effectiveValue(qId) === val;
            btn.classList.toggle('is-selected', selected);
            btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
    };

    if (nameInput) {
        nameInput.value = state.name || '';
        nameInput.addEventListener('input', () => {
            state.name = nameInput.value.trim().slice(0, 60);
            saveState();
        });
    }

    const EN_STATIC = {
        'cs-back-label': 'Back to Portfolio',
        'cs-eyebrow': 'FREE COMMUNITY TOOL · 100% PRIVATE IN YOUR BROWSER',
        'cs-title-start': 'Everyday Cyber ',
        'cs-title-accent': 'Safety Check',
        'cs-subtitle': 'A simple 90-second self-check for parents, students, friends, and small business owners. No signup, no server tracking — your answers stay strictly on your device and turn into an easy 2-minute fix checklist.',
        'cs-lang-hint': 'More languages: use your browser’s Translate menu.',
        'cs-chip-banking': 'Banking & UPI',
        'cs-chip-social': 'WhatsApp & Social',
        'cs-chip-accounts': 'Passwords & 2FA',
        'cs-chip-scams': 'Scam & AI Shield',
        'cs-score-kicker': 'Your Shield Score',
        'cs-name-label-text': 'Your name ',
        'cs-name-opt': '(optional — not mandatory)',
        'cs-optin-text': 'Opt in to save my score & optional name to Chinmay’s private Cyber Safety log (no IP/email/cookies · auto-deleted after 90 days).',
        'cs-save-cloud-label': 'Save Result (Optional)',
        'cs-share-label': 'Copy Family Safety Card',
        'cs-print-label': 'Save / Print Card',
        'cs-ask-label': 'Ask Aegis about a message',
        'cs-reset-btn': 'Reset check',
        'cs-privacy-strong': '100% private:',
        'cs-privacy-body': 'Answers are calculated inside your browser and saved only in your device’s localStorage so you can come back and tick off fixes.',
        'cs-fix-kicker': 'Personalized Action Plan',
        'cs-fix-heading-start': 'Your 2-minute ',
        'cs-fix-heading-accent': 'fix checklist',
        'cs-em-kicker': 'If Something Already Happened',
        'cs-emergency-heading': 'First 15 minutes after a scam',
        'cs-em-badge': 'Act fast · Freeze money first',
        'cs-em1-t': '1. Stop & disconnect',
        'cs-em1-d': 'Hang up immediately. Turn on Airplane mode if you installed any unknown app (.apk, AnyDesk, TeamViewer).',
        'cs-em2-t': '2. Freeze your bank / cards',
        'cs-em2-d': 'Call your bank’s official number from the back of your card to block UPI, debit/credit cards, and netbanking.',
        'cs-em3-t': '3. Report within the golden hour',
        'cs-em3-d': 'Save screenshots of transactions, phone numbers, and chats — early reports dramatically improve recovery odds.',
        'cs-em4-t': '4. Change passwords from a clean phone',
        'cs-em4-d': 'Reset your primary email, WhatsApp PIN, and banking passwords on a trusted device, and turn on 2-Step Verification.',
        'cs-hl-india': 'INDIA · HELPLINE 1930',
        'cs-hl-india-sub': 'Call 1930 immediately for UPI / bank fraud'
    };

    const applyStaticLang = () => {
        const d = t();
        document.documentElement.lang = state.lang;
        const map = d ? {
            'cs-back-label': d.back,
            'cs-eyebrow': d.eyebrow,
            'cs-title-start': d.titleStart,
            'cs-title-accent': d.titleAccent,
            'cs-subtitle': d.subtitle,
            'cs-lang-hint': d.langHint,
            'cs-chip-banking': d.chipBanking,
            'cs-chip-social': d.chipSocial,
            'cs-chip-accounts': d.chipAccounts,
            'cs-chip-scams': d.chipScams,
            'cs-score-kicker': d.scoreKicker,
            'cs-name-label-text': d.nameLabel,
            'cs-name-opt': d.nameOpt,
            'cs-optin-text': d.optinText,
            'cs-save-cloud-label': d.saveBtn,
            'cs-share-label': d.shareBtn,
            'cs-print-label': d.printBtn,
            'cs-ask-label': d.askBtn,
            'cs-reset-btn': d.resetBtn,
            'cs-privacy-strong': d.privacyStrong,
            'cs-privacy-body': d.privacyBody,
            'cs-fix-kicker': d.fixKicker,
            'cs-fix-heading-start': d.fixHeadingStart,
            'cs-fix-heading-accent': d.fixHeadingAccent,
            'cs-em-kicker': d.emKicker,
            'cs-emergency-heading': d.emHeading,
            'cs-em-badge': d.emBadge,
            'cs-em1-t': d.em1t,
            'cs-em1-d': d.em1d,
            'cs-em2-t': d.em2t,
            'cs-em2-d': d.em2d,
            'cs-em3-t': d.em3t,
            'cs-em3-d': d.em3d,
            'cs-em4-t': d.em4t,
            'cs-em4-d': d.em4d,
            'cs-hl-india': d.hlIndia,
            'cs-hl-india-sub': d.hlIndiaSub
        } : EN_STATIC;
        Object.entries(map).forEach(([id, txt]) => {
            const node = document.getElementById(id);
            if (node && typeof txt === 'string') node.textContent = txt;
        });
        if (nameInput) nameInput.placeholder = d ? d.namePlaceholder : 'Add name to personalize or share';
        document.querySelectorAll('.cs-lang-pill').forEach((btn) => {
            const active = btn.dataset.lang === state.lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    };

    document.querySelectorAll('.cs-lang-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            state.lang = (lang === 'mr' || lang === 'hi') ? lang : 'en';
            saveState();
            applyStaticLang();
            renderQuestions();
            renderScoreAndFixes();
        });
    });

    if (printBtn) {
        printBtn.addEventListener('click', () => window.print());
    }

    if (saveCloudBtn && saveStatus) {
        saveCloudBtn.addEventListener('click', async () => {
            if (!optinCheck || !optinCheck.checked) {
                const d = t();
                saveStatus.hidden = false;
                saveStatus.textContent = d ? d.needConsentMsg : 'Check the opt-in box above if you want to save your score (totally optional).';
                return;
            }
            const { answeredCount, overall, pillarStats } = computeSummary();
            if (answeredCount < 1 || overall === null) {
                const d = t();
                saveStatus.hidden = false;
                saveStatus.textContent = d ? d.needAnswerMsg : 'Answer at least 1 habit check first, then click Save Result.';
                return;
            }
            const d = t();
            const tier = tierForScore(overall, answeredCount);
            const pillarScores = {};
            pillarStats.forEach((ps) => {
                if (typeof ps.avg === 'number') pillarScores[ps.id] = Math.round(ps.avg);
            });
            saveCloudBtn.disabled = true;
            if (saveCloudLabel) saveCloudLabel.textContent = d ? d.savingBtn : 'Saving…';
            saveStatus.hidden = false;
            saveStatus.textContent = d ? d.savingBtn : 'Saving opted-in result…';
            try {
                const res = await fetch('https://analytics.chinmaydhok.com/cyber-safety-save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        consent: true,
                        display_name: (state.name || '').trim().slice(0, 60),
                        score: Math.round(overall),
                        tier: tier.label,
                        answered_count: answeredCount,
                        pillar_scores: pillarScores
                    })
                });
                const body = await res.json().catch(() => ({}));
                if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`);
                saveStatus.textContent = d ? d.savedOkMsg : 'Saved! Stored in a separate table (zero IP/email/cookies) and auto-deleted after 90 days.';
                if (saveCloudLabel) saveCloudLabel.textContent = d ? d.savedBtn : 'Saved ✓';
            } catch (err) {
                saveStatus.textContent = `Could not save right now (${err.message || 'network error'}). Your score stays saved locally in this browser.`;
                if (saveCloudLabel) saveCloudLabel.textContent = 'Save Result (Optional)';
            } finally {
                saveCloudBtn.disabled = false;
            }
        });
    }

    if (shareBtn && shareLabel) {
        shareBtn.addEventListener('click', async () => {
            const { answeredCount, overall } = computeSummary();
            const tier = tierForScore(overall || 0, answeredCount);
            const cleanName = (state.name || '').trim();
            const namePrefix = cleanName ? `${cleanName} — ` : '';
            const scoreLine = answeredCount === ALL_QUESTIONS.length && overall !== null
                ? `${namePrefix}Everyday Cyber Safety Score: ${overall}/100 (${tier.label})`
                : (answeredCount > 0
                    ? `${namePrefix}Everyday Cyber Safety Check (${answeredCount}/${ALL_QUESTIONS.length} habits checked so far)`
                    : `${namePrefix}Free 90-second Everyday Cyber Safety Check (100% private)`);
            const msg = [
                scoreLine,
                '',
                '3 Golden Rules to share with family:',
                '1. Never enter your UPI PIN to receive money.',
                '2. Turn on 2-Step Verification on WhatsApp & Email.',
                '3. Hang up on any "Digital Arrest" or urgent OTP call.',
                '',
                'Take the free check (zero signup): https://chinmaydhok.com/cyber-safety'
            ].join('\n');
            try {
                await navigator.clipboard.writeText(msg);
                shareLabel.textContent = 'Copied! Share on WhatsApp';
                window.setTimeout(() => { shareLabel.textContent = 'Copy Family Safety Card'; }, 2400);
            } catch {
                shareLabel.textContent = 'Copy link: chinmaydhok.com/cyber-safety';
                window.setTimeout(() => { shareLabel.textContent = 'Copy Family Safety Card'; }, 3000);
            }
        });
    }

    if (askAegisBtn) {
        askAegisBtn.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('secbot:open', {
                detail: { tab: 'ask', prompt: 'How can I spot a UPI, WhatsApp, or Digital Arrest scam?' }
            }));
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            state = { lang: state.lang || 'en', name: '', answers: {}, fixed: {} };
            if (nameInput) nameInput.value = '';
            saveState();
            syncQuestionSelections();
            renderScoreAndFixes();
        });
    }

    applyStaticLang();
    renderQuestions();
    renderScoreAndFixes();
})();
