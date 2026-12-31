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
            if (!raw) return { name: '', answers: {}, fixed: {} };
            const parsed = JSON.parse(raw);
            return {
                name: typeof parsed?.name === 'string' ? parsed.name.slice(0, 60) : '',
                answers: isPlainObj(parsed?.answers) ? parsed.answers : {},
                fixed: isPlainObj(parsed?.fixed) ? parsed.fixed : {}
            };
        } catch {
            return { name: '', answers: {}, fixed: {} };
        }
    };

    const saveState = () => {
        try {
            localStorage.setItem(STORAGE_SLOT, JSON.stringify(state));
        } catch {}
    };

    let state = loadState();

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
                label: p.shortLabel,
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
        if (!count) return { label: 'Start checking', color: 'var(--primary)' };
        if (count < ALL_QUESTIONS.length) return { label: `In progress (${count}/${ALL_QUESTIONS.length})`, color: 'var(--primary)' };
        if (score >= 85) return { label: 'Cyber-Ready Guardian', color: 'var(--c-code)' };
        if (score >= 65) return { label: 'Solid Foundation', color: 'var(--c-cloud)' };
        if (score >= 40) return { label: 'Quick Wins Waiting', color: 'var(--c-grc)' };
        return { label: 'Priority Tune-Up', color: 'var(--c-app)' };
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
    const translateSelect = document.getElementById('cs-translate-select');
    const translateBtn = document.getElementById('cs-translate-btn');
    const shareLabel = document.getElementById('cs-share-label');
    const askAegisBtn = document.getElementById('cs-ask-aegis-btn');
    const resetBtn = document.getElementById('cs-reset-btn');

    const renderScoreAndFixes = () => {
        const { answeredCount, overall, pillarStats } = computeSummary();
        const tier = tierForScore(overall || 0, answeredCount);

        if (progressPillEl) progressPillEl.textContent = `${answeredCount} / ${ALL_QUESTIONS.length} checked`;
        if (tierLabelEl) {
            tierLabelEl.textContent = tier.label;
            tierLabelEl.style.color = answeredCount ? tier.color : '';
        }
        if (scoreValueEl) scoreValueEl.textContent = overall !== null ? String(overall) : '—';
        if (scoreSubEl) scoreSubEl.textContent = overall !== null ? (answeredCount < ALL_QUESTIONS.length ? 'score so far' : 'out of 100') : 'out of 100';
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
                fixCountEl.textContent = 'Answer questions above';
                const empty = el('div', { class: 'cs-fix-empty' });
                empty.append(
                    el('span', { class: 'material-symbols-rounded', 'aria-hidden': 'true' }, 'checklist'),
                    el('span', {}, 'Tap any answer above to build your personalized 2-minute fix checklist. Only items you want to strengthen will appear here.')
                );
                fixListEl.replaceChildren(empty);
            } else if (!gaps.length) {
                fixCountEl.textContent = '0 fixes needed';
                const empty = el('div', { class: 'cs-fix-empty' });
                empty.append(
                    el('span', { class: 'material-symbols-rounded', 'aria-hidden': 'true' }, 'verified_user'),
                    el('span', {}, 'Awesome work! You marked every checked habit as Protected. Share this check with a parent or friend to help protect them too.')
                );
                fixListEl.replaceChildren(empty);
            } else {
                fixCountEl.textContent = remaining ? `${remaining} quick fix${remaining === 1 ? '' : 'es'} left` : 'All fixes completed!';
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
                        const card = el('article', { class: `cs-fix-card${isFixed ? ' is-fixed' : ''}` });
                        const sev = el(
                            'span',
                            { class: `cs-fix-severity ${isFixed ? 'is-done' : isRisk ? 'is-risk' : 'is-partial'}` },
                            isFixed ? 'Fixed ✓' : (isRisk ? 'High impact' : 'Quick win')
                        );
                        const body = el('div', { class: 'cs-fix-body' });
                        body.append(
                            el('h3', {}, `${q.pillarTitle}: ${q.title}`),
                            el('p', {}, q.fix),
                            el('span', { class: 'cs-fix-path' }, q.path)
                        );
                        const btn = el('button', { type: 'button', class: 'cs-fix-toggle' }, isFixed ? 'Undo' : 'Mark Fixed ✓');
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
            const tile = el('span', { class: 'cs-pillar-icon-tile', 'aria-hidden': 'true' });
            tile.appendChild(el('span', { class: 'material-symbols-rounded', 'aria-hidden': 'true' }, pillar.icon));
            const titles = el('div');
            titles.append(el('h2', { class: 'cs-pillar-title' }, pillar.title), el('p', { class: 'cs-pillar-sub' }, pillar.sub));
            headLeft.append(tile, titles);
            head.append(headLeft, el('span', { id: `cs-badge-${pillar.id}`, class: 'cs-pillar-badge' }, `0/${pillar.questions.length}`));

            const qList = el('div', { class: 'cs-q-list' });
            pillar.questions.forEach((q) => {
                qCounter += 1;
                const item = el('div', { class: 'cs-q-item' });
                const qHead = el('div', { class: 'cs-q-head' });
                const copy = el('div', { class: 'cs-q-copy' });
                copy.append(el('h3', {}, q.title), el('p', {}, q.detail));
                qHead.append(el('span', { class: 'cs-q-num' }, String(qCounter).padStart(2, '0')), copy);

                const curVal = effectiveValue(q.id);
                const opts = el('div', { class: 'cs-opt-row', role: 'group', 'aria-label': q.title });
                [
                    { val: 'safe', label: '✅ Protected' },
                    { val: 'partial', label: '⚠️ Not sure / Partly' },
                    { val: 'risk', label: '🔴 Needs a fix' }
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

    if (translateSelect && translateBtn) {
        const updateTranslateHref = () => {
            const tl = String(translateSelect.value || 'mr').replace(/[^a-zA-Z-]/g, '') || 'mr';
            const targetUrl = encodeURIComponent('https://chinmaydhok.com/cyber-safety');
            translateBtn.href = `https://translate.google.com/translate?sl=en&tl=${encodeURIComponent(tl)}&u=${targetUrl}`;
        };
        translateSelect.addEventListener('change', updateTranslateHref);
        updateTranslateHref();
    }

    if (printBtn) {
        printBtn.addEventListener('click', () => window.print());
    }

    if (saveCloudBtn && saveStatus) {
        saveCloudBtn.addEventListener('click', async () => {
            if (!optinCheck || !optinCheck.checked) {
                saveStatus.hidden = false;
                saveStatus.textContent = 'Check the opt-in box above if you want to save your score (totally optional).';
                return;
            }
            const { answeredCount, overall, pillarStats } = computeSummary();
            if (answeredCount < 1 || overall === null) {
                saveStatus.hidden = false;
                saveStatus.textContent = 'Answer at least 1 habit check first, then click Save Result.';
                return;
            }
            const tier = tierForScore(overall, answeredCount);
            const pillarScores = {};
            pillarStats.forEach((ps) => {
                if (typeof ps.avg === 'number') pillarScores[ps.id] = Math.round(ps.avg);
            });
            saveCloudBtn.disabled = true;
            if (saveCloudLabel) saveCloudLabel.textContent = 'Saving…';
            saveStatus.hidden = false;
            saveStatus.textContent = 'Saving opted-in result…';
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
                saveStatus.textContent = 'Saved! Stored in a separate table (zero IP/email/cookies) and auto-deleted after 90 days.';
                if (saveCloudLabel) saveCloudLabel.textContent = 'Saved ✓';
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
            state = { name: '', answers: {}, fixed: {} };
            if (nameInput) nameInput.value = '';
            saveState();
            syncQuestionSelections();
            renderScoreAndFixes();
        });
    }

    renderQuestions();
    renderScoreAndFixes();
})();
