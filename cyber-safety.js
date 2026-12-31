/* ==========================================================================
   Everyday Cyber Safety Check — 100% Client-Side, Strict CSP, Zero Tracking
   Guided Quiz + All-12 Checklist + Spot-the-Scam + Downloadable PNG Card
   Stores only optional progress & fixed flags under localStorage cd_cyber_safety_v1
   ========================================================================== */
(() => {
    'use strict';

    const STORAGE_SLOT = 'cd_cyber_safety_v1';
    const CIRCUMFERENCE = 2 * Math.PI * 64; // 402.12
    const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const PILLARS = [
        {
            id: 'banking',
            title: 'Banking, UPI & Cards',
            shortLabel: 'Banking & UPI',
            sub: 'Stop instant payment traps & unauthorized card charges',
            icon: 'account_balance_wallet',
            color: 'var(--c-code)',
            hex: '#81c995',
            questions: [
                {
                    id: 'upi-pin',
                    title: 'If someone says "enter your UPI PIN to receive money," do you refuse?',
                    example: 'An OLX buyer sends a ₹5,000 collect request saying "Type your PIN to get paid." Entering your PIN actually sends ₹5,000 OUT of your bank account.',
                    detail: 'Real refunds, prizes, or payments NEVER ask you to scan a QR code or type your UPI PIN.',
                    fix: 'Remember: PIN = Money Leaving Your Account. Decline unknown collect requests and block the sender.',
                    path: 'PhonePe / GPay / Paytm → Decline Collect Request → Report Scam'
                },
                {
                    id: 'card-limits',
                    title: 'Do your cards have spending limits and instant SMS/app alerts turned ON?',
                    example: 'If a card number leaks online, someone can drain ₹80,000 overnight. A ₹5,000 daily cap plus instant alerts stops big damage fast.',
                    detail: 'Turning off international usage when you are not travelling also blocks foreign fraud attempts.',
                    fix: 'Open your bank app, turn ON SMS/push alerts, disable unused international payments, and set a daily limit.',
                    path: 'Bank App → Cards → Manage Controls / Limits → Save'
                },
                {
                    id: 'kyc-calls',
                    title: 'If a caller claims "your bank KYC expired," do you hang up without sharing an OTP?',
                    example: 'A scammer posing as your bank manager says your account will freeze in 10 minutes unless you read back an OTP or install AnyDesk.',
                    detail: 'No real bank employee ever asks for your OTP or remote access to your phone screen.',
                    fix: 'Hang up and call the official helpline printed on the back of your card yourself.',
                    path: 'Rule: Never share an OTP or screen share on a phone call'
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
            hex: '#8ab4f8',
            questions: [
                {
                    id: 'wa-pin',
                    title: 'Have you turned ON WhatsApp\'s 6-digit Two-Step Verification PIN?',
                    example: 'A stranger messages "I sent my OTP to your number by mistake — please forward it." With your own 6-digit PIN enabled, they still cannot hijack your WhatsApp.',
                    detail: 'Once scammers hijack WhatsApp, they impersonate you and ask your family for urgent money.',
                    fix: 'Turn on Two-Step Verification with a memorable 6-digit PIN (different from your ATM PIN) plus your recovery email.',
                    path: 'WhatsApp → Settings → Account → Two-step verification'
                },
                {
                    id: 'friend-links',
                    title: 'When a friend sends a weird link, do you call them before tapping it?',
                    example: 'A hacked friend sends "Is that you in this video?" or "Vote for my child." Tapping the link and entering your code hands your account over immediately.',
                    detail: 'Scam links often look like they came from someone you trust because their account was taken over first.',
                    fix: 'Pause and call or text your friend on a separate channel before opening unexpected links or typing any code.',
                    path: 'Habit: Never log in from a link sent inside a chat message'
                },
                {
                    id: 'social-privacy',
                    title: 'Are strangers blocked from adding you to random WhatsApp groups?',
                    example: 'One morning you wake up added to a "Double Return Stock Tips" group full of fake profit screenshots designed to pressure people into sending cash.',
                    detail: 'Open profile and group settings make it easy for scammers to target you with investment or phishing chats.',
                    fix: 'Restrict WhatsApp "Groups" and "Last seen / About" to My Contacts, and review privacy on Instagram/Facebook.',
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
            hex: '#c58af9',
            questions: [
                {
                    id: 'email-2fa',
                    title: 'Is your main email protected with 2-Step Verification (App or Passkey)?',
                    example: 'If someone guesses your Gmail password, they can hit "Forgot Password" to take over your shopping, social media, and banking logins.',
                    detail: 'Your primary email (Gmail, Outlook, Apple ID) is the master key to almost every other account you own.',
                    fix: 'Enable 2-Step Verification using a Passkey or authenticator app (stronger than SMS) and save backup codes offline.',
                    path: 'Google Account → Security → 2-Step Verification / Passkeys'
                },
                {
                    id: 'unique-pw',
                    title: 'Do your email and bank use a different password than shopping apps?',
                    example: 'Using the same password on a small shopping site and your main Gmail means one data breach unlocks everything else automatically.',
                    detail: 'You do not need to memorize dozens of passwords — your phone\'s built-in password manager remembers them for free.',
                    fix: 'Use Apple Passwords, Google Password Manager, or Bitwarden to generate unique 12+ character passwords.',
                    path: 'Browser / Phone Settings → Passwords → Change reused logins'
                },
                {
                    id: 'device-lock',
                    title: 'Are a 6+ digit screen lock, auto-updates, and Find My Device ON?',
                    example: 'If your phone slips out in a cab or market, Find My Device lets you lock it or erase sensitive bank apps remotely from another device.',
                    detail: 'Automatic OS and app updates silently patch newly discovered security bugs.',
                    fix: 'Use a 6+ digit PIN or biometric lock, turn on auto-updates, and verify Find My Device / Find My iPhone is active.',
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
            hex: '#f28b82',
            questions: [
                {
                    id: 'digital-arrest',
                    title: 'If a "police / CBI" video caller says you are under Digital Arrest, would you hang up?',
                    example: 'Scammers wear uniforms on Skype/WhatsApp claiming an illegal parcel was linked to your Aadhaar and keep you scared until you transfer ₹50,000+.',
                    detail: 'Real police, CBI, or customs never conduct arrests over video calls or ask for "verification deposits."',
                    fix: 'Disconnect immediately, call a trusted family member, and report the number to 1930 / official police.',
                    path: 'Golden rule: Disconnect immediately · Call 1930 / official police'
                },
                {
                    id: 'ai-voice',
                    title: 'If a panicked "relative" calls begging for cash, do you hang up and call back?',
                    example: '"Mom, I had an accident, send ₹20,000 right now!" — AI can clone a voice from a 10-second Instagram reel to fake an emergency call.',
                    detail: 'Urgent emotional calls make it hard to think straight — a quick callback stops AI voice scams instantly.',
                    fix: 'Hang up, call the person back on their saved number, and agree on a simple 2-word family safe phrase.',
                    path: 'Family step: Share a 2-word code phrase at dinner tonight'
                },
                {
                    id: 'apk-wifi',
                    title: 'Do you delete WhatsApp ".apk" files like "Wedding_Invite.apk" without opening them?',
                    example: 'An unknown message says "Open this card to see the wedding venue." Installing that .apk file silently hides malware that steals bank OTPs.',
                    detail: 'Also avoid logging into banking apps over open, password-free public Wi-Fi.',
                    fix: 'Install apps only from Google Play Store or Apple App Store, keep Play Protect ON, and use mobile data for banking.',
                    path: 'Play Store → Profile → Play Protect → Turn ON scanning'
                }
            ]
        }
    ];

    const EN_SCAMS = [
        {
            id: 'upi-cashback',
            channel: 'SMS / WhatsApp',
            sender: '+91 98XX-XX4120',
            title: '₹4,500 Cashback Collect Request',
            message: 'Congrats! You won ₹4,500 cashback. Tap the link and enter your UPI PIN right now to receive the money directly in your bank.',
            answer: 'scam',
            explain: 'You NEVER enter your UPI PIN to receive money. A UPI PIN only authorizes money leaving your account.',
            flags: ['PIN to receive', 'Prize urgency', 'Unknown sender']
        },
        {
            id: 'digital-arrest',
            channel: 'Video Call',
            sender: 'Unknown · "Crime Branch"',
            title: 'Fake "Digital Arrest" Threat',
            message: 'A suspicious parcel linked to your ID was seized. Stay on this video call and transfer ₹50,000 as a refundable verification deposit.',
            answer: 'scam',
            explain: 'Real police, CBI, or customs never conduct arrests over WhatsApp/Skype or demand verification transfers.',
            flags: ['Fear & urgency', 'Video arrest', 'Money transfer demand']
        },
        {
            id: 'real-bank-alert',
            channel: 'Official Bank SMS',
            sender: 'AX-HDFCBK',
            title: 'Card Spend Transaction Alert',
            message: 'Alert: Rs 1,200 spent on card XX4821. Not you? Block immediately inside your official bank app or call the number on the back of your card. Do NOT share OTP.',
            answer: 'safe',
            explain: 'No suspicious link, no OTP request, and no pressure — it directs you to your own official app and card helpline.',
            flags: ['No link', 'No OTP ask', 'Official app advice']
        }
    ];

    const ALL_QUESTIONS = PILLARS.flatMap((p) => p.questions.map((q) => ({
        ...q,
        pillarId: p.id,
        pillarTitle: p.shortLabel,
        pillarIcon: p.icon,
        color: p.color,
        hex: p.hex
    })));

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
            if (!raw) return { lang: 'en', mode: 'guided', currentIdx: 0, cardIdx: 0, cardOrder: ALL_QUESTIONS.map((_, i) => i), mastered: {}, name: '', answers: {}, fixed: {}, scamAnswers: {} };
            const parsed = JSON.parse(raw);
            const idx = Number.isInteger(parsed?.currentIdx) ? Math.min(Math.max(parsed.currentIdx, 0), ALL_QUESTIONS.length - 1) : 0;
            const cIdx = Number.isInteger(parsed?.cardIdx) ? Math.min(Math.max(parsed.cardIdx, 0), ALL_QUESTIONS.length - 1) : 0;
            const validOrder = Array.isArray(parsed?.cardOrder) && parsed.cardOrder.length === ALL_QUESTIONS.length && parsed.cardOrder.every((n) => Number.isInteger(n) && n >= 0 && n < ALL_QUESTIONS.length);
            return {
                lang: (parsed?.lang === 'mr' || parsed?.lang === 'hi') ? parsed.lang : 'en',
                mode: (parsed?.mode === 'list' || parsed?.mode === 'cards') ? parsed.mode : 'guided',
                currentIdx: idx,
                cardIdx: cIdx,
                cardOrder: validOrder ? parsed.cardOrder : ALL_QUESTIONS.map((_, i) => i),
                mastered: isPlainObj(parsed?.mastered) ? parsed.mastered : {},
                name: typeof parsed?.name === 'string' ? parsed.name.slice(0, 60) : '',
                answers: isPlainObj(parsed?.answers) ? parsed.answers : {},
                fixed: isPlainObj(parsed?.fixed) ? parsed.fixed : {},
                scamAnswers: isPlainObj(parsed?.scamAnswers) ? parsed.scamAnswers : {}
            };
        } catch {
            return { lang: 'en', mode: 'guided', currentIdx: 0, cardIdx: 0, cardOrder: ALL_QUESTIONS.map((_, i) => i), mastered: {}, name: '', answers: {}, fixed: {}, scamAnswers: {} };
        }
    };

    const saveState = () => {
        try {
            localStorage.setItem(STORAGE_SLOT, JSON.stringify(state));
        } catch {}
    };

    let state = loadState();
    let displayedScore = null;
    let scoreRaf = null;
    let lastCompleteState = false;
    let cardFlipped = false;

    const t = () => (state.lang !== 'en' && window.CS_I18N && window.CS_I18N[state.lang]) || null;
    const pText = (pillar) => {
        const dict = t();
        return (dict && dict.pillars && dict.pillars[pillar.id]) || { title: pillar.title, short: pillar.shortLabel, sub: pillar.sub };
    };
    const qText = (q) => {
        const dict = t();
        return (dict && dict.questions && dict.questions[q.id]) || { title: q.title, example: q.example, detail: q.detail, fix: q.fix, path: q.path };
    };
    const getScams = () => {
        const dict = t();
        return (dict && Array.isArray(dict.scams) && dict.scams.length) ? dict.scams : EN_SCAMS;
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
                hex: p.hex,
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
        if (!count) return { label: d ? d.startChecking : 'Start checking', color: 'var(--primary)', hex: '#8ab4f8' };
        if (count < ALL_QUESTIONS.length) return { label: d ? d.inProgress(count, ALL_QUESTIONS.length) : `In progress (${count}/${ALL_QUESTIONS.length})`, color: 'var(--primary)', hex: '#8ab4f8' };
        if (score >= 85) return { label: d ? d.tierGuardian : 'Cyber-Ready Guardian', color: 'var(--c-code)', hex: '#81c995' };
        if (score >= 65) return { label: d ? d.tierSolid : 'Solid Foundation', color: 'var(--c-cloud)', hex: '#8ab4f8' };
        if (score >= 40) return { label: d ? d.tierQuick : 'Quick Wins Waiting', color: 'var(--c-grc)', hex: '#fdd663' };
        return { label: d ? d.tierTuneUp : 'Priority Tune-Up', color: 'var(--c-app)', hex: '#f28b82' };
    };

    const guidedContainer = document.getElementById('cs-guided-container');
    const pillarsContainer = document.getElementById('cs-pillars-container');
    const cardsContainer = document.getElementById('cs-cards-container');
    const modeGuidedBtn = document.getElementById('cs-mode-guided');
    const modeListBtn = document.getElementById('cs-mode-list');
    const modeCardsBtn = document.getElementById('cs-mode-cards');
    const keyHintEl = document.getElementById('cs-key-hint');
    const scoreValueEl = document.getElementById('cs-score-value');
    const scoreSubEl = document.getElementById('cs-score-sub');
    const tierLabelEl = document.getElementById('cs-tier-label');
    const progressPillEl = document.getElementById('cs-progress-pill');
    const gaugeFillEl = document.getElementById('cs-gauge-fill');
    const pillarBarsEl = document.getElementById('cs-pillar-bars');
    const fixListEl = document.getElementById('cs-fix-list');
    const fixCountEl = document.getElementById('cs-fix-count');
    const scamGridEl = document.getElementById('cs-scam-grid');
    const scamScoreEl = document.getElementById('cs-scam-score');
    const scamResetBtn = document.getElementById('cs-scam-reset');
    const downloadCardBtn = document.getElementById('cs-download-card-btn');
    const downloadLabel = document.getElementById('cs-download-label');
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

    const animateScoreNumber = (target) => {
        if (!scoreValueEl) return;
        if (scoreRaf) {
            window.cancelAnimationFrame(scoreRaf);
            scoreRaf = null;
        }
        if (target === null) {
            displayedScore = null;
            scoreValueEl.textContent = '—';
            return;
        }
        if (REDUCED_MOTION || displayedScore === null || displayedScore === target) {
            displayedScore = target;
            scoreValueEl.textContent = String(target);
            return;
        }
        const from = displayedScore;
        const delta = target - from;
        const start = performance.now();
        const duration = 320;
        const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(from + delta * eased);
            scoreValueEl.textContent = String(val);
            if (p < 1) {
                scoreRaf = window.requestAnimationFrame(tick);
            } else {
                displayedScore = target;
                scoreRaf = null;
            }
        };
        scoreRaf = window.requestAnimationFrame(tick);
    };

    const setMode = (nextMode, shouldSave = true) => {
        state.mode = (nextMode === 'list' || nextMode === 'cards') ? nextMode : 'guided';
        if (shouldSave) saveState();
        const isGuided = state.mode === 'guided';
        const isList = state.mode === 'list';
        const isCards = state.mode === 'cards';
        if (modeGuidedBtn) {
            modeGuidedBtn.classList.toggle('is-active', isGuided);
            modeGuidedBtn.setAttribute('aria-selected', String(isGuided));
        }
        if (modeListBtn) {
            modeListBtn.classList.toggle('is-active', isList);
            modeListBtn.setAttribute('aria-selected', String(isList));
        }
        if (modeCardsBtn) {
            modeCardsBtn.classList.toggle('is-active', isCards);
            modeCardsBtn.setAttribute('aria-selected', String(isCards));
        }
        if (guidedContainer) guidedContainer.hidden = !isGuided;
        if (pillarsContainer) pillarsContainer.hidden = !isList;
        if (cardsContainer) cardsContainer.hidden = !isCards;
        if (keyHintEl) {
            const d = t();
            keyHintEl.hidden = isList;
            keyHintEl.textContent = isCards
                ? (d ? d.fcKeyHint : 'Keys: Space flip · ←/→ move · G got it · R review')
                : (d ? d.keyHint : 'Keys: 1–3 answer · ←/→ move');
        }
        if (isGuided) renderGuided();
        else if (isCards) renderFlashcards();
        else syncQuestionSelections();
    };

    const renderFlashcards = () => {
        if (!cardsContainer) return;
        const d = t();
        if (!Array.isArray(state.cardOrder) || state.cardOrder.length !== ALL_QUESTIONS.length) {
            state.cardOrder = ALL_QUESTIONS.map((_, i) => i);
        }
        const safePos = Math.min(Math.max(state.cardIdx || 0, 0), ALL_QUESTIONS.length - 1);
        state.cardIdx = safePos;
        const q = ALL_QUESTIONS[state.cardOrder[safePos]] || ALL_QUESTIONS[0];
        const pillarObj = PILLARS.find((p) => p.id === q.pillarId) || PILLARS[0];
        const pt = pText(pillarObj);
        const qt = qText(q);
        const cardStatus = state.mastered[q.id] || null;

        let gotCount = 0;
        let revCount = 0;
        ALL_QUESTIONS.forEach((item) => {
            if (state.mastered[item.id] === 'got') gotCount += 1;
            else if (state.mastered[item.id] === 'review') revCount += 1;
        });

        const top = el('div', { class: 'cs-fc-top' });
        const stats = el('div', { class: 'cs-fc-stats' });
        stats.append(
            el('strong', {}, d ? d.fcMastered(gotCount, ALL_QUESTIONS.length) : `${gotCount} / ${ALL_QUESTIONS.length} mastered`),
            el('span', {}, `· ${d ? d.fcNeedReview(revCount) : `${revCount} to review`}`)
        );

        const utils = el('div', { class: 'cs-fc-utils' });
        const shuffleBtn = el('button', { type: 'button', class: 'cs-fc-util-btn' });
        shuffleBtn.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'shuffle'),
            el('span', {}, d ? d.fcShuffle : 'Shuffle')
        );
        shuffleBtn.addEventListener('click', () => {
            const arr = state.cardOrder.slice();
            const randBuf = new Uint32Array(1);
            for (let i = arr.length - 1; i > 0; i -= 1) {
                window.crypto.getRandomValues(randBuf);
                const j = randBuf[0] % (i + 1);
                const tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
            state.cardOrder = arr;
            state.cardIdx = 0;
            cardFlipped = false;
            saveState();
            renderFlashcards();
        });

        const resetDeckBtn = el('button', { type: 'button', class: 'cs-fc-util-btn' }, d ? d.fcResetDeck : 'Reset');
        resetDeckBtn.addEventListener('click', () => {
            state.cardOrder = ALL_QUESTIONS.map((_, i) => i);
            state.cardIdx = 0;
            state.mastered = {};
            cardFlipped = false;
            saveState();
            renderFlashcards();
        });
        utils.append(shuffleBtn, resetDeckBtn);
        top.append(stats, utils);

        const stage = el('div', { class: `cs-fc-stage cs-pillar-${q.pillarId}` });
        const cardBtn = el('button', {
            type: 'button',
            class: `cs-fc-card${cardFlipped ? ' is-flipped' : ''}`,
            'aria-pressed': String(cardFlipped),
            'aria-label': cardFlipped ? `${qt.fix} — tap to show question` : `${qt.title} — tap to flip for golden rule`
        });

        const front = el('div', { class: 'cs-fc-face cs-fc-front' });
        const fHead = el('div', { class: 'cs-fc-face-head' });
        fHead.append(
            el('span', { class: 'cs-fc-kicker' }, `${pt.short} · ${d ? d.fcFrontKicker : 'Habit Check'}`),
            el('span', { class: 'cs-fc-counter' }, `${safePos + 1} / ${ALL_QUESTIONS.length}`)
        );
        const fBody = el('div', { class: 'cs-fc-body' });
        fBody.append(el('h2', { class: 'cs-fc-title' }, qt.title));
        if (qt.example) {
            const exBox = el('div', { class: 'cs-example-box' });
            exBox.append(
                el('span', { class: 'cs-example-label' }, d ? d.exampleLabel : 'Real-life example'),
                el('p', { class: 'cs-example-text' }, qt.example)
            );
            fBody.appendChild(exBox);
        } else {
            fBody.appendChild(el('p', { class: 'cs-fc-detail' }, qt.detail));
        }
        const fCue = el('span', { class: 'cs-fc-cue' });
        fCue.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'flip'),
            el('span', {}, d ? d.fcTapToFlip : 'Tap or press Space to reveal fix')
        );
        front.append(fHead, fBody, fCue);

        const back = el('div', { class: 'cs-fc-face cs-fc-back' });
        const bHead = el('div', { class: 'cs-fc-face-head' });
        bHead.append(
            el('span', { class: 'cs-fc-kicker' }, d ? d.fcBackKicker : 'Golden Rule & 2-Min Fix'),
            el('span', { class: 'cs-fc-counter' }, `${safePos + 1} / ${ALL_QUESTIONS.length}`)
        );
        const bBody = el('div', { class: 'cs-fc-body' });
        bBody.append(
            el('p', { class: 'cs-fc-detail' }, qt.fix),
            el('span', { class: 'cs-fix-path' }, qt.path)
        );
        const bCue = el('span', { class: 'cs-fc-cue' });
        bCue.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'flip'),
            el('span', {}, d ? d.fcTapToBack : 'Tap to flip back')
        );
        back.append(bHead, bBody, bCue);

        cardBtn.append(front, back);
        cardBtn.addEventListener('click', () => {
            cardFlipped = !cardFlipped;
            cardBtn.classList.toggle('is-flipped', cardFlipped);
            cardBtn.setAttribute('aria-pressed', String(cardFlipped));
        });
        stage.appendChild(cardBtn);

        const actions = el('div', { class: 'cs-fc-actions' });
        const markRow = el('div', { class: 'cs-fc-mark-row' });
        const gotBtn = el('button', {
            type: 'button',
            class: `cs-fc-mark-btn is-got${cardStatus === 'got' ? ' is-active' : ''}`
        }, d ? d.fcGotIt : 'Got it ✓');
        gotBtn.addEventListener('click', () => {
            state.mastered[q.id] = 'got';
            cardFlipped = false;
            if (safePos < ALL_QUESTIONS.length - 1) state.cardIdx = safePos + 1;
            saveState();
            renderFlashcards();
        });

        const revBtn = el('button', {
            type: 'button',
            class: `cs-fc-mark-btn is-review${cardStatus === 'review' ? ' is-active' : ''}`
        }, d ? d.fcReviewAgain : 'Review again');
        revBtn.addEventListener('click', () => {
            state.mastered[q.id] = 'review';
            cardFlipped = false;
            if (safePos < ALL_QUESTIONS.length - 1) state.cardIdx = safePos + 1;
            saveState();
            renderFlashcards();
        });
        markRow.append(gotBtn, revBtn);

        const nav = el('div', { class: 'cs-fc-nav' });
        const prevBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm', disabled: safePos === 0 }, d ? d.prevBtn : 'Prev');
        prevBtn.addEventListener('click', () => {
            if (safePos > 0) {
                state.cardIdx = safePos - 1;
                cardFlipped = false;
                saveState();
                renderFlashcards();
            }
        });
        const nextBtn = el('button', { type: 'button', class: 'btn btn-primary btn-sm', disabled: safePos === ALL_QUESTIONS.length - 1 }, d ? d.nextBtn : 'Next');
        nextBtn.addEventListener('click', () => {
            if (safePos < ALL_QUESTIONS.length - 1) {
                state.cardIdx = safePos + 1;
                cardFlipped = false;
                saveState();
                renderFlashcards();
            }
        });
        nav.append(prevBtn, nextBtn);
        actions.append(markRow, nav);

        const nodes = [top, stage, actions];
        if (gotCount === ALL_QUESTIONS.length) {
            const done = el('div', { class: 'cs-complete-banner' });
            const copy = el('div', { class: 'cs-complete-copy' });
            const txt = el('div');
            txt.append(
                el('h3', {}, d ? d.fcDoneTitle : 'All 12 flashcards mastered!'),
                el('p', {}, d ? d.fcDoneSub : 'Ready to test yourself or download your Shield Card to share with family.')
            );
            copy.append(el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'verified_user'), txt);
            const tryQuiz = el('button', { type: 'button', class: 'btn btn-primary btn-sm' }, d ? d.modeGuided : 'Guided Quiz');
            tryQuiz.addEventListener('click', () => setMode('guided'));
            done.append(copy, tryQuiz);
            nodes.push(done);
        }

        cardsContainer.replaceChildren(...nodes);
    };

    const renderGuided = () => {
        if (!guidedContainer) return;
        const d = t();
        const q = ALL_QUESTIONS[state.currentIdx] || ALL_QUESTIONS[0];
        const pillarObj = PILLARS.find((p) => p.id === q.pillarId) || PILLARS[0];
        const pt = pText(pillarObj);
        const qt = qText(q);
        const curVal = effectiveValue(q.id);
        const { answeredCount, overall } = computeSummary();
        const pctWidth = Math.round((answeredCount / ALL_QUESTIONS.length) * 100);

        const card = el('article', { class: `cs-guided-card cs-pillar-${q.pillarId}` });

        const progressWrap = el('div', { class: 'cs-guided-progress' });
        const meta = el('div', { class: 'cs-guided-meta' });
        const pillarTag = el('span', { class: 'cs-guided-pillar' });
        pillarTag.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, pillarObj.icon),
            el('span', {}, pt.short)
        );
        const stepLabel = d ? d.stepOf(state.currentIdx + 1, ALL_QUESTIONS.length) : `Step ${state.currentIdx + 1} of ${ALL_QUESTIONS.length}`;
        meta.append(pillarTag, el('span', { class: 'cs-guided-step' }, stepLabel));

        const bar = el('div', { class: 'cs-guided-bar', 'aria-hidden': 'true' });
        const fill = el('div', { class: 'cs-guided-fill' });
        fill.style.width = `${pctWidth}%`;
        bar.appendChild(fill);

        const dots = el('div', { class: 'cs-guided-dots', role: 'group', 'aria-label': 'Jump to question' });
        ALL_QUESTIONS.forEach((item, idx) => {
            const val = effectiveValue(item.id);
            const classes = ['cs-step-dot'];
            if (idx === state.currentIdx) classes.push('is-current');
            else if (val) classes.push(`is-${val}`);
            const dot = el('button', {
                type: 'button',
                class: classes.join(' '),
                'aria-label': `${idx + 1}: ${qText(item).title}`,
                'aria-current': idx === state.currentIdx ? 'step' : false
            });
            dot.addEventListener('click', () => {
                state.currentIdx = idx;
                saveState();
                renderGuided();
            });
            dots.appendChild(dot);
        });

        progressWrap.append(meta, bar, dots);

        const body = el('div', { class: 'cs-guided-body' });
        body.append(el('h2', { class: 'cs-guided-title' }, qt.title));
        if (qt.example) {
            const exBox = el('div', { class: 'cs-example-box' });
            exBox.append(
                el('span', { class: 'cs-example-label' }, d ? d.exampleLabel : 'Real-life example'),
                el('p', { class: 'cs-example-text' }, qt.example)
            );
            body.appendChild(exBox);
        }
        body.appendChild(el('p', { class: 'cs-guided-detail' }, qt.detail));

        const opts = el('div', { class: 'cs-guided-opts', role: 'group', 'aria-label': qt.title });
        [
            { val: 'safe', key: '1', label: d ? d.optSafe : '✅ Yes, I do this' },
            { val: 'partial', key: '2', label: d ? d.optPartial : '⚠️ Sometimes / Not sure' },
            { val: 'risk', key: '3', label: d ? d.optRisk : '🔴 Not yet' }
        ].forEach((opt) => {
            const selected = curVal === opt.val;
            const btn = el('button', {
                type: 'button',
                class: `cs-guided-opt${selected ? ' is-selected' : ''}`,
                'data-val': opt.val,
                'aria-pressed': String(selected)
            });
            btn.append(el('span', {}, opt.label), el('span', { class: 'cs-guided-key', 'aria-hidden': 'true' }, opt.key));
            btn.addEventListener('click', () => selectAnswer(q.id, opt.val));
            opts.appendChild(btn);
        });

        card.append(progressWrap, body, opts);

        if (curVal) {
            const fb = el('div', { class: `cs-feedback-box is-${curVal}`, role: 'status', 'aria-live': 'polite' });
            const fbHead = el('div', { class: 'cs-feedback-head' });
            fbHead.append(
                el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, curVal === 'safe' ? 'verified' : 'tips_and_updates'),
                el('span', {}, curVal === 'safe' ? (d ? d.greatHabit : 'Great habit! You are protected here.') : (d ? d.quickTipTitle : 'Quick 2-minute fix:'))
            );
            fb.appendChild(fbHead);
            if (curVal === 'safe') {
                fb.appendChild(el('p', {}, qt.path));
            } else {
                fb.append(el('p', {}, qt.fix), el('span', { class: 'cs-fix-path' }, qt.path));
            }
            card.appendChild(fb);
        }

        const nav = el('div', { class: 'cs-guided-nav' });
        const prevBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm', disabled: state.currentIdx === 0 });
        prevBtn.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'arrow_back'),
            el('span', {}, d ? d.prevBtn : 'Previous')
        );
        prevBtn.addEventListener('click', () => {
            if (state.currentIdx > 0) {
                state.currentIdx -= 1;
                saveState();
                renderGuided();
            }
        });

        const isLast = state.currentIdx === ALL_QUESTIONS.length - 1;
        const nextBtn = el('button', { type: 'button', class: 'btn btn-primary btn-sm' });
        nextBtn.append(
            el('span', {}, isLast ? (d ? d.finishBtn : 'View Fix Checklist') : (d ? d.nextBtn : 'Next Question')),
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, isLast ? 'checklist' : 'arrow_forward')
        );
        nextBtn.addEventListener('click', () => {
            if (!isLast) {
                state.currentIdx += 1;
                saveState();
                renderGuided();
            } else {
                const target = document.getElementById('cs-fix-section');
                if (target) target.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
            }
        });

        nav.append(prevBtn, nextBtn);
        card.appendChild(nav);

        const nodes = [card];

        if (answeredCount === ALL_QUESTIONS.length && overall !== null) {
            const gapsLeft = ALL_QUESTIONS.filter((item) => (state.answers[item.id] === 'risk' || state.answers[item.id] === 'partial') && !state.fixed[item.id]).length;
            const banner = el('div', { class: 'cs-complete-banner' });
            const copyWrap = el('div', { class: 'cs-complete-copy' });
            const copyText = el('div');
            copyText.append(
                el('h3', {}, d ? d.completeTitle(overall) : `All 12 checked! Your score is ${overall}/100`),
                el('p', {}, d ? d.completeSub(gapsLeft) : (gapsLeft ? `${gapsLeft} quick fix${gapsLeft === 1 ? '' : 'es'} waiting below.` : 'Awesome — all 12 everyday habits are protected!'))
            );
            copyWrap.append(el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'verified_user'), copyText);
            const actions = el('div', { class: 'cs-complete-actions' });
            const reviewBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm' }, d ? d.reviewAllBtn : 'Review All 12');
            reviewBtn.addEventListener('click', () => setMode('list'));
            const jumpFixesBtn = el('a', { class: 'btn btn-primary btn-sm', href: '#cs-fix-section' }, d ? d.jumpFixesBtn : 'Fix Checklist');
            actions.append(reviewBtn, jumpFixesBtn);
            banner.append(copyWrap, actions);
            nodes.push(banner);
        }

        guidedContainer.replaceChildren(...nodes);
    };

    const selectAnswer = (qId, val) => {
        state.answers[qId] = val;
        if (val !== 'safe') delete state.fixed[qId];
        saveState();
        syncQuestionSelections();
        if (state.mode === 'guided') renderGuided();
        renderScoreAndFixes();
    };

    const renderScoreAndFixes = () => {
        const { answeredCount, overall, pillarStats } = computeSummary();
        const tier = tierForScore(overall || 0, answeredCount);
        const d = t();

        if (progressPillEl) progressPillEl.textContent = `${answeredCount} / ${ALL_QUESTIONS.length} ${d ? d.checkedWord : 'checked'}`;
        const miniScoreEl = document.getElementById('cs-mini-score');
        if (miniScoreEl) miniScoreEl.textContent = `${answeredCount} / ${ALL_QUESTIONS.length} · ${overall !== null ? `${overall}/100` : '—'}`;
        if (tierLabelEl) {
            tierLabelEl.textContent = tier.label;
            tierLabelEl.style.color = answeredCount ? tier.color : '';
            const justCompleted = answeredCount === ALL_QUESTIONS.length && !lastCompleteState;
            lastCompleteState = answeredCount === ALL_QUESTIONS.length;
            if (justCompleted && !REDUCED_MOTION) {
                tierLabelEl.classList.remove('cs-tier-pulse');
                void tierLabelEl.offsetWidth;
                tierLabelEl.classList.add('cs-tier-pulse');
            }
        }
        animateScoreNumber(overall);
        if (scoreSubEl) {
            scoreSubEl.textContent = overall !== null
                ? (answeredCount < ALL_QUESTIONS.length ? (d ? d.scoreSoFar : 'score so far') : (d ? d.scoreOutOf : 'out of 100'))
                : (d ? d.scoreOutOf : 'out of 100');
        }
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

        pillarStats.forEach((ps) => {
            const badge = document.getElementById(`cs-badge-${ps.id}`);
            if (badge) badge.textContent = ps.pct !== null ? `${ps.pct}% · ${ps.answered}/${ps.total}` : `${ps.answered}/${ps.total}`;
        });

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
                            if (state.mode === 'guided') renderGuided();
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
        const d = t();
        const nodes = PILLARS.map((pillar) => {
            const group = el('section', { id: `pillar-${pillar.id}`, class: `cs-pillar-group cs-pillar-${pillar.id}` });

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
            pillar.questions.forEach((q) => {
                qCounter += 1;
                const qt = qText(q);
                const item = el('div', { class: 'cs-q-item' });
                const qHead = el('div', { class: 'cs-q-head' });
                const copy = el('div', { class: 'cs-q-copy' });
                copy.append(el('h3', {}, qt.title));
                if (qt.example) {
                    const exP = el('p', { class: 'cs-example-inline' });
                    exP.append(el('strong', {}, `${d ? d.exampleLabel : 'Real example:'} `), document.createTextNode(qt.example));
                    copy.appendChild(exP);
                } else {
                    copy.appendChild(el('p', {}, qt.detail));
                }
                qHead.append(el('span', { class: 'cs-q-num' }, String(qCounter).padStart(2, '0')), copy);

                const curVal = effectiveValue(q.id);
                const opts = el('div', { class: 'cs-opt-row', role: 'group', 'aria-label': qt.title });
                [
                    { val: 'safe', label: d ? d.optSafe : '✅ Yes, I do this' },
                    { val: 'partial', label: d ? d.optPartial : '⚠️ Sometimes / Not sure' },
                    { val: 'risk', label: d ? d.optRisk : '🔴 Not yet' }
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
                    btn.addEventListener('click', () => selectAnswer(q.id, opt.val));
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

    const renderScams = () => {
        if (!scamGridEl) return;
        const d = t();
        const items = getScams();
        let correctCount = 0;

        const cards = items.map((scam) => {
            const guess = state.scamAnswers[scam.id] || null;
            const isCorrect = guess && guess === scam.answer;
            if (isCorrect) correctCount += 1;

            const classes = ['cs-scam-card'];
            if (guess) classes.push(isCorrect ? 'is-correct' : 'is-wrong');
            const card = el('article', { class: classes.join(' ') });

            const top = el('div', { class: 'cs-scam-top' });
            const chan = el('span', { class: 'cs-scam-channel' });
            chan.append(
                el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, scam.id === 'digital-arrest' ? 'videocam' : 'sms'),
                el('span', {}, scam.channel)
            );
            top.append(chan, el('span', { class: 'cs-scam-sender' }, scam.sender));

            const title = el('h3', { class: 'cs-scam-title' }, scam.title);
            const bubble = el('p', { class: 'cs-scam-bubble' }, scam.message);

            const actions = el('div', { class: 'cs-scam-actions', role: 'group', 'aria-label': scam.title });
            [
                { guess: 'scam', label: d ? d.scamBtnScam : '🚨 Scam' },
                { guess: 'safe', label: d ? d.scamBtnSafe : '✅ Safe' }
            ].forEach((opt) => {
                const selected = guess === opt.guess;
                const btn = el('button', {
                    type: 'button',
                    class: `cs-scam-btn${selected ? ' is-selected' : ''}`,
                    'data-guess': opt.guess,
                    'aria-pressed': String(selected)
                }, opt.label);
                btn.addEventListener('click', () => {
                    state.scamAnswers[scam.id] = opt.guess;
                    saveState();
                    renderScams();
                });
                actions.appendChild(btn);
            });

            card.append(top, title, bubble, actions);

            if (guess) {
                const verdict = el('div', { class: 'cs-scam-verdict', role: 'status', 'aria-live': 'polite' });
                const actualText = scam.answer === 'scam'
                    ? (d ? d.scamActualScam : 'This is a scam')
                    : (d ? d.scamActualSafe : 'This is a safe official alert');
                const lead = isCorrect
                    ? (d ? `${d.scamCorrect} · ${actualText}` : `Right call! · ${actualText}`)
                    : (d ? `${d.scamOops} · ${actualText}` : `Good catch to learn · ${actualText}`);
                verdict.append(el('strong', {}, lead), el('p', {}, scam.explain));
                const flagsWrap = el('div', { class: 'cs-scam-flags' });
                (scam.flags || []).forEach((f) => flagsWrap.appendChild(el('span', { class: 'cs-scam-flag' }, f)));
                verdict.appendChild(flagsWrap);
                card.appendChild(verdict);
            }

            return card;
        });

        scamGridEl.replaceChildren(...cards);
        if (scamScoreEl) {
            scamScoreEl.textContent = d ? d.scamSpotted(correctCount, items.length) : `${correctCount} / ${items.length} spotted`;
        }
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

    const downloadShieldCard = () => {
        const d = t();
        const { answeredCount, overall, pillarStats } = computeSummary();
        const tier = tierForScore(overall || 0, answeredCount);
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Obsidian background
        ctx.fillStyle = '#0a0b0d';
        ctx.fillRect(0, 0, 1080, 1080);

        // Top 4-stop spectrum bar
        const grad = ctx.createLinearGradient(0, 0, 1080, 0);
        grad.addColorStop(0, '#ea4335');
        grad.addColorStop(0.3, '#d93b7a');
        grad.addColorStop(0.64, '#8b3fe6');
        grad.addColorStop(1, '#4285f4');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 12);

        // Inner card frame
        ctx.fillStyle = '#15181d';
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(64, 72, 952, 936, 36);
        ctx.fill();
        ctx.stroke();

        // Header text
        const fontStack = "'Google Sans', 'Roboto', system-ui, sans-serif";
        ctx.fillStyle = '#8ab4f8';
        ctx.font = `600 22px monospace`;
        ctx.fillText('CHINMAYDHOK.COM · CYBER SAFETY', 120, 152);

        ctx.fillStyle = '#f2f3f5';
        ctx.font = `700 46px ${fontStack}`;
        const cleanName = (state.name || '').trim();
        ctx.fillText(cleanName ? `${cleanName}` : 'Everyday Cyber Safety', 120, 214);

        ctx.fillStyle = '#a3a9b2';
        ctx.font = `400 26px ${fontStack}`;
        ctx.fillText(d ? d.cardSubtitle : 'Personal Cyber Safety Shield Card', 120, 256);

        // Score Gauge Ring
        const cx = 250;
        const cy = 445;
        const r = 112;
        ctx.lineWidth = 22;
        ctx.strokeStyle = '#1b1f25';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        const scoreVal = overall !== null ? overall : 0;
        const frac = overall !== null ? Math.max(0.02, scoreVal / 100) : 0;
        if (frac > 0) {
            ctx.strokeStyle = tier.hex || '#8ab4f8';
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
            ctx.stroke();
        }

        ctx.textAlign = 'center';
        ctx.fillStyle = '#f2f3f5';
        ctx.font = `700 72px ${fontStack}`;
        ctx.fillText(overall !== null ? String(overall) : '—', cx, cy + 16);
        ctx.fillStyle = '#8e96a3';
        ctx.font = `500 22px monospace`;
        ctx.fillText(`${answeredCount}/${ALL_QUESTIONS.length}`, cx, cy + 54);
        ctx.textAlign = 'left';

        // Tier label
        ctx.fillStyle = tier.hex || '#8ab4f8';
        ctx.font = `700 34px ${fontStack}`;
        ctx.fillText(tier.label, 420, 354);

        // 4 Pillar bars
        pillarStats.forEach((ps, idx) => {
            const y = 408 + idx * 54;
            ctx.fillStyle = '#f2f3f5';
            ctx.font = `600 22px ${fontStack}`;
            ctx.fillText(ps.label, 420, y);

            ctx.textAlign = 'right';
            ctx.fillStyle = '#a3a9b2';
            ctx.font = `600 20px monospace`;
            ctx.fillText(ps.pct !== null ? `${ps.pct}%` : `${ps.answered}/${ps.total}`, 952, y);
            ctx.textAlign = 'left';

            ctx.fillStyle = '#1b1f25';
            ctx.beginPath();
            ctx.roundRect(420, y + 12, 532, 14, 7);
            ctx.fill();

            const barW = Math.round(((ps.pct !== null ? ps.pct : 0) / 100) * 532);
            if (barW > 0) {
                ctx.fillStyle = ps.hex || '#8ab4f8';
                ctx.beginPath();
                ctx.roundRect(420, y + 12, barW, 14, 7);
                ctx.fill();
            }
        });

        // Divider + 3 Golden Rules
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(120, 668);
        ctx.lineTo(952, 668);
        ctx.stroke();

        ctx.fillStyle = '#8ab4f8';
        ctx.font = `600 22px monospace`;
        ctx.fillText(d ? d.cardRulesTitle : '3 GOLDEN RULES FOR FAMILY', 120, 720);

        ctx.fillStyle = '#f2f3f5';
        ctx.font = `500 26px ${fontStack}`;
        ctx.fillText(d ? d.cardRule1 : '1. Never enter your UPI PIN to receive money.', 120, 774);
        ctx.fillText(d ? d.cardRule2 : '2. Enable 2-Step Verification on WhatsApp & Email.', 120, 822);
        ctx.fillText(d ? d.cardRule3 : '3. Hang up on "Digital Arrest" or urgent OTP calls.', 120, 870);

        // Footer
        ctx.fillStyle = '#8e96a3';
        ctx.font = `500 21px monospace`;
        const dateStr = new Date().toISOString().slice(0, 10);
        ctx.fillText(d ? d.cardFooter : 'Free 90s Check: chinmaydhok.com/cyber-safety', 120, 950);
        ctx.textAlign = 'right';
        ctx.fillText(dateStr, 952, 950);

        const dataUrl = canvas.toDataURL('image/png');
        const link = el('a', { href: dataUrl, download: 'cyber-safety-card.png' });
        document.body.appendChild(link);
        link.click();
        link.remove();

        if (downloadLabel) {
            const orig = d ? d.downloadBtn : 'Download Shield Card (PNG)';
            downloadLabel.textContent = d ? d.downloadedBtn : 'PNG Downloaded ✓';
            window.setTimeout(() => {
                const cur = t();
                downloadLabel.textContent = cur ? cur.downloadBtn : orig;
            }, 2400);
        }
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
        'cs-download-label': 'Download Shield Card (PNG)',
        'cs-share-label': 'Copy Family Safety Card',
        'cs-print-label': 'Save / Print Card',
        'cs-ask-label': 'Ask Aegis about a message',
        'cs-reset-btn': 'Reset check',
        'cs-privacy-strong': '100% private:',
        'cs-privacy-body': 'Answers are calculated inside your browser and saved only in your device’s localStorage so you can come back and tick off fixes.',
        'cs-mode-guided-label': 'Guided Quiz',
        'cs-mode-list-label': 'All 12 Checklist',
        'cs-mode-cards-label': 'Flashcards',
        'cs-key-hint': 'Keys: 1–3 answer · ←/→ move',
        'cs-fix-kicker': 'Personalized Action Plan',
        'cs-fix-heading-start': 'Your 2-minute ',
        'cs-fix-heading-accent': 'fix checklist',
        'cs-scam-kicker': 'Quick Practice · 3 Real Messages',
        'cs-scam-heading-start': 'Spot the ',
        'cs-scam-heading-accent': 'scam',
        'cs-scam-sub': 'Test your instinct on 3 realistic messages families receive every week. Instant red-flag breakdown.',
        'cs-scam-reset': 'Reset',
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
            'cs-download-label': d.downloadBtn,
            'cs-share-label': d.shareBtn,
            'cs-print-label': d.printBtn,
            'cs-ask-label': d.askBtn,
            'cs-reset-btn': d.resetBtn,
            'cs-privacy-strong': d.privacyStrong,
            'cs-privacy-body': d.privacyBody,
            'cs-mode-guided-label': d.modeGuided,
            'cs-mode-list-label': d.modeList,
            'cs-mode-cards-label': d.modeCards,
            'cs-key-hint': state.mode === 'cards' ? d.fcKeyHint : d.keyHint,
            'cs-fix-kicker': d.fixKicker,
            'cs-fix-heading-start': d.fixHeadingStart,
            'cs-fix-heading-accent': d.fixHeadingAccent,
            'cs-scam-kicker': d.scamKicker,
            'cs-scam-heading-start': d.scamHeadingStart,
            'cs-scam-heading-accent': d.scamHeadingAccent,
            'cs-scam-sub': d.scamSub,
            'cs-scam-reset': d.scamReset,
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
            if (state.mode === 'guided') renderGuided();
            if (state.mode === 'cards') renderFlashcards();
            renderScoreAndFixes();
            renderScams();
        });
    });

    if (modeGuidedBtn) modeGuidedBtn.addEventListener('click', () => setMode('guided'));
    if (modeListBtn) modeListBtn.addEventListener('click', () => setMode('list'));
    if (modeCardsBtn) modeCardsBtn.addEventListener('click', () => setMode('cards'));

    document.querySelectorAll('[data-pillar-jump]').forEach((chip) => {
        chip.addEventListener('click', (e) => {
            const pId = chip.getAttribute('data-pillar-jump');
            if (!pId) return;
            if (state.mode === 'guided') {
                e.preventDefault();
                const firstIdx = ALL_QUESTIONS.findIndex((q) => q.pillarId === pId);
                if (firstIdx >= 0) {
                    state.currentIdx = firstIdx;
                    saveState();
                    renderGuided();
                    if (guidedContainer) guidedContainer.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'center' });
                }
            } else if (state.mode === 'cards') {
                e.preventDefault();
                const firstPos = state.cardOrder.findIndex((qIdx) => ALL_QUESTIONS[qIdx] && ALL_QUESTIONS[qIdx].pillarId === pId);
                if (firstPos >= 0) {
                    state.cardIdx = firstPos;
                    cardFlipped = false;
                    saveState();
                    renderFlashcards();
                    if (cardsContainer) cardsContainer.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'center' });
                }
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;

        if (state.mode === 'cards') {
            const curQ = ALL_QUESTIONS[state.cardOrder[state.cardIdx]];
            if (!curQ) return;
            if (e.key === ' ' && target.tagName !== 'BUTTON') {
                e.preventDefault();
                cardFlipped = !cardFlipped;
                renderFlashcards();
            } else if (e.key === 'ArrowLeft' && state.cardIdx > 0) {
                state.cardIdx -= 1;
                cardFlipped = false;
                saveState();
                renderFlashcards();
            } else if (e.key === 'ArrowRight' && state.cardIdx < ALL_QUESTIONS.length - 1) {
                state.cardIdx += 1;
                cardFlipped = false;
                saveState();
                renderFlashcards();
            } else if (e.key === 'g' || e.key === 'G') {
                state.mastered[curQ.id] = 'got';
                cardFlipped = false;
                if (state.cardIdx < ALL_QUESTIONS.length - 1) state.cardIdx += 1;
                saveState();
                renderFlashcards();
            } else if (e.key === 'r' || e.key === 'R') {
                state.mastered[curQ.id] = 'review';
                cardFlipped = false;
                if (state.cardIdx < ALL_QUESTIONS.length - 1) state.cardIdx += 1;
                saveState();
                renderFlashcards();
            }
            return;
        }

        if (state.mode !== 'guided') return;
        const q = ALL_QUESTIONS[state.currentIdx];
        if (!q) return;
        if (e.key === '1') selectAnswer(q.id, 'safe');
        else if (e.key === '2') selectAnswer(q.id, 'partial');
        else if (e.key === '3') selectAnswer(q.id, 'risk');
        else if (e.key === 'ArrowLeft' && state.currentIdx > 0) {
            state.currentIdx -= 1;
            saveState();
            renderGuided();
        } else if (e.key === 'ArrowRight' && state.currentIdx < ALL_QUESTIONS.length - 1) {
            state.currentIdx += 1;
            saveState();
            renderGuided();
        }
    });

    if (downloadCardBtn) downloadCardBtn.addEventListener('click', downloadShieldCard);
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    if (scamResetBtn) {
        scamResetBtn.addEventListener('click', () => {
            state.scamAnswers = {};
            saveState();
            renderScams();
        });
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
                if (typeof ps.pct === 'number') pillarScores[ps.id] = Math.round(ps.pct);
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
                if (saveCloudLabel) {
                    const cur = t();
                    saveCloudLabel.textContent = cur ? cur.saveBtn : 'Save Result (Optional)';
                }
            } finally {
                saveCloudBtn.disabled = false;
            }
        });
    }

    if (shareBtn && shareLabel) {
        shareBtn.addEventListener('click', async () => {
            const d = t();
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
                shareLabel.textContent = d ? d.shareCopied : 'Copied! Share on WhatsApp';
                window.setTimeout(() => {
                    const cur = t();
                    shareLabel.textContent = cur ? cur.shareBtn : 'Copy Family Safety Card';
                }, 2400);
            } catch {
                shareLabel.textContent = 'Copy link: chinmaydhok.com/cyber-safety';
                window.setTimeout(() => {
                    const cur = t();
                    shareLabel.textContent = cur ? cur.shareBtn : 'Copy Family Safety Card';
                }, 3000);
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
            state = { lang: state.lang || 'en', mode: state.mode || 'guided', currentIdx: 0, cardIdx: 0, cardOrder: ALL_QUESTIONS.map((_, i) => i), mastered: {}, name: '', answers: {}, fixed: {}, scamAnswers: {} };
            cardFlipped = false;
            lastCompleteState = false;
            if (nameInput) nameInput.value = '';
            if (optinCheck) optinCheck.checked = false;
            if (saveStatus) {
                saveStatus.hidden = true;
                saveStatus.textContent = '';
            }
            if (saveCloudLabel) {
                const cur = t();
                saveCloudLabel.textContent = cur ? cur.saveBtn : 'Save Result (Optional)';
            }
            saveState();
            syncQuestionSelections();
            if (state.mode === 'guided') renderGuided();
            if (state.mode === 'cards') renderFlashcards();
            renderScoreAndFixes();
            renderScams();
        });
    }

    applyStaticLang();
    renderQuestions();
    setMode(state.mode, false);
    renderScoreAndFixes();
    renderScams();
})();
