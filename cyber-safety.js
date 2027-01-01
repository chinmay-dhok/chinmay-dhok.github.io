/* ==========================================================================
   Everyday Cyber Safety Check — Calm 12-Card Interactive Test
   6 Real-Life Scam Moment Cards + 6 Quick Phone Check Cards
   LearnLM-style hints · Duolingo-style warm feedback · Quizlet-style retry queue
   100% Client-Side · Strict CSP · Zero Tracking · Zero .innerHTML
   ========================================================================== */
(() => {
    'use strict';

    const STORAGE_SLOT = 'cd_cyber_safety_v4';
    const CIRCUMFERENCE = 2 * Math.PI * 60; // 376.99
    const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const PILLAR_META = {
        banking: { label: 'Banking & UPI', icon: 'account_balance_wallet', brand: 'upi', color: 'var(--c-code)', hex: '#81c995' },
        social: { label: 'WhatsApp & Social', icon: 'chat', brand: 'whatsapp', color: 'var(--c-cloud)', hex: '#8ab4f8' },
        accounts: { label: 'Passwords & 2FA', icon: 'passkey', color: 'var(--c-ai)', hex: '#c58af9' },
        scams: { label: 'Scam & AI Shield', icon: 'shield_lock', color: 'var(--c-app)', hex: '#f28b82' }
    };

    function brandSvg(key, size = 16) {
        const NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'brand-svg');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        const addPath = (fill, d) => {
            const p = document.createElementNS(NS, 'path');
            p.setAttribute('fill', fill);
            p.setAttribute('d', d);
            svg.appendChild(p);
        };
        if (key === 'upi') {
            addPath('#F47920', 'M10.4 3.5 16 12l-5.6 8.5H6.8L12.4 12 6.8 3.5h3.6Z');
            addPath('#097939', 'M15.4 3.5 21 12l-5.6 8.5h-3.6L17.4 12l-5.6-8.5h3.6Z');
        } else if (key === 'whatsapp') {
            addPath('#25D366', 'M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.8 4.9-1.3A9.9 9.9 0 1 0 12.04 2Zm5.8 14c-.25.7-1.45 1.35-2 1.43-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.3-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.22.58.35.07.13.07.73-.18 1.43Z');
        }
        return svg;
    }

    // Verified official advisories & reports (PIB/MHA I4C, RBI, FBI IC3 2024, CISA)
    const OFFICIAL_INCIDENTS = {
        'upi-pin': {
            fact: 'MHA I4C & RBI warn that UPI PIN entry always authorizes money leaving your account — collect/refund traps are among India’s most reported payment frauds.',
            label: 'cybercrime.gov.in ↗',
            url: 'https://cybercrime.gov.in'
        },
        'wa-pin': {
            fact: 'MHA I4C/PIB advisories document hijackers using compromised WhatsApp accounts to impersonate victims and request urgent transfers from family and finance teams.',
            label: 'cybercrime.gov.in ↗',
            url: 'https://cybercrime.gov.in'
        },
        'kyc-calls': {
            fact: 'Over 5 years, Indian authorities logged 66 lakh+ cybercrime complaints (~₹55,000 crore in losses); RBI & I4C stress banks never ask for OTPs or screen sharing.',
            label: 'RBI Official ↗',
            url: 'https://www.rbi.org.in'
        },
        'card-limits': {
            fact: 'RBI security controls pair instant alerts with user-set domestic/international card limits to contain unauthorized charges quickly.',
            label: 'RBI Official ↗',
            url: 'https://www.rbi.org.in'
        },
        'digital-arrest': {
            fact: 'MHA I4C, CBI & RBI have repeatedly warned that “digital arrest” has no basis in law — authorities blocked thousands of spoofed Skype IDs & WhatsApp accounts.',
            label: 'MHA / I4C 1930 ↗',
            url: 'https://cybercrime.gov.in'
        },
        'email-2fa': {
            fact: 'FBI IC3 2024 reported $2.77B+ in Business Email Compromise losses alone and $16.6B total cybercrime losses (+33% YoY). CISA recommends Passkeys / FIDO2 MFA.',
            label: 'FBI IC3 ↗',
            url: 'https://www.ic3.gov'
        },
        'friend-links': {
            fact: 'FBI IC3 2024 ranked phishing & spoofing #1 with 193,407 complaints — attackers routinely exploit hijacked accounts and fake login links.',
            label: 'FBI IC3 ↗',
            url: 'https://www.ic3.gov'
        },
        'social-privacy': {
            fact: 'FBI IC3 2024 reported investment fraud as the highest-loss category globally at $6.57B+, frequently initiated through unsolicited chat groups.',
            label: 'FBI IC3 ↗',
            url: 'https://www.ic3.gov'
        },
        'ai-voice': {
            fact: 'PIB & financial regulators warn fraudsters clone voices from short social clips to fake family or boss emergencies and pressure instant UPI transfers.',
            label: 'cybercrime.gov.in ↗',
            url: 'https://cybercrime.gov.in'
        },
        'unique-pw': {
            fact: 'FBI IC3 2024 logged 64,882 personal data breach complaints ($1.45B in losses) — reused passwords turn one leaked site into multiple takeovers.',
            label: 'FBI IC3 ↗',
            url: 'https://www.ic3.gov'
        },
        'apk-wifi': {
            fact: 'CERT-In & PIB/I4C warn malicious .apk files disguised as wedding invites, e-challans, and bills secretly intercept SMS OTPs and hijack banking & WhatsApp apps.',
            label: 'cybercrime.gov.in ↗',
            url: 'https://cybercrime.gov.in'
        },
        'device-lock': {
            fact: 'CISA advises keeping OS auto-updates, strong locks, and phishing-resistant MFA active to close exploited mobile flaws before attackers strike.',
            label: 'CISA Official ↗',
            url: 'https://www.cisa.gov'
        }
    };

    const CARDS = [
        {
            id: 'upi-pin',
            pillar: 'banking',
            kind: 'scenario',
            prompt: 'An OLX buyer sends a ₹5,000 request saying "Enter your UPI PIN to receive your money." What do you do?',
            bubbleSender: 'OLX Buyer · UPI Request',
            bubbleText: 'I sent ₹5,000. Tap Accept and enter your UPI PIN so the money reaches your bank.',
            hint: 'Ask yourself: are you receiving money right now, or sending money?',
            options: [
                { val: 'safe', label: 'Decline & block them' },
                { val: 'risk', label: 'Enter my PIN to get paid' },
                { val: 'partial', label: 'Ask them on chat first' }
            ],
            rightTitle: 'Nice! You just saved yourself ₹5,000.',
            rightBody: 'You spotted the #1 UPI scam. Entering a UPI PIN only ever sends money OUT of your bank account — never in.',
            wrongText: 'When you type your UPI PIN on a "receive money" request, it actually approves ₹5,000 leaving your account.',
            fixText: 'Decline unknown collect requests immediately, block the sender, and report them in your UPI app.',
            path: 'PhonePe / GPay / Paytm → Decline → Report Scam'
        },
        {
            id: 'wa-pin',
            pillar: 'social',
            kind: 'habit',
            prompt: 'Is your WhatsApp locked with a secret 6-digit Two-Step Verification PIN?',
            note: 'Quick check on your own phone — takes 30 seconds to turn ON.',
            hint: 'This is different from your ATM PIN or phone lock screen.',
            options: [
                { val: 'safe', label: "Yes, it's ON" },
                { val: 'partial', label: 'Not sure what that is' },
                { val: 'risk', label: 'No, not yet' }
            ],
            rightTitle: 'Awesome! Your WhatsApp is locked tight.',
            rightBody: 'Even if someone tricks you into sharing a 6-digit SMS code, your own secret PIN still stops them from taking over your chats.',
            wrongText: 'Without a 6-digit PIN, one forwarded SMS code lets scammers lock you out and message your family asking for cash.',
            fixText: 'Turn on Two-Step Verification with a memorable 6-digit PIN (different from your ATM PIN) plus your recovery email.',
            path: 'WhatsApp → Settings → Account → Two-step verification'
        },
        {
            id: 'kyc-calls',
            pillar: 'banking',
            kind: 'scenario',
            prompt: 'A caller claiming to be your bank manager says your account freezes in 10 minutes unless you read an OTP or install AnyDesk. What do you do?',
            bubbleSender: 'Unknown Call · "Bank Support"',
            bubbleText: 'Your KYC is expired. Read out the OTP we just sent or install AnyDesk so I can fix it.',
            hint: 'Would a real bank ever ask for your OTP or remote access to your screen?',
            options: [
                { val: 'safe', label: 'Hang up & call the number on my card' },
                { val: 'risk', label: 'Read the OTP quickly so it stays open' },
                { val: 'partial', label: 'Stay on the call & ask questions' }
            ],
            rightTitle: 'Well done! You shut down a classic KYC trap.',
            rightBody: 'No real bank employee ever needs your OTP or screen-share app. Calling the official card helpline puts you back in control.',
            wrongText: 'Sharing an OTP or installing AnyDesk lets scammers drain your account while you are still on the phone with them.',
            fixText: 'Hang up right away. If you are worried about your account, call the official number printed on the back of your card.',
            path: 'Rule: Never share an OTP or screen share on a call'
        },
        {
            id: 'card-limits',
            pillar: 'banking',
            kind: 'habit',
            prompt: 'Do your debit/credit cards have a daily spending limit and instant SMS/app alerts ON?',
            note: 'Most bank apps let you adjust this in under a minute.',
            hint: 'A ₹5,000 daily online cap stops big damage if a card number leaks.',
            options: [
                { val: 'safe', label: 'Yes, both are ON' },
                { val: 'partial', label: 'Not sure — need to check' },
                { val: 'risk', label: 'No, not set yet' }
            ],
            rightTitle: 'Smart move! Your card damage is capped.',
            rightBody: 'With instant alerts and a sensible daily limit, any suspicious charge flags immediately before serious money disappears.',
            wrongText: 'Without a daily cap, a leaked card number can lose ₹80,000+ overnight before you even wake up.',
            fixText: 'Open your bank app, turn ON SMS/push alerts, switch off unused international usage, and set a daily spend cap.',
            path: 'Bank App → Cards → Manage Limits → Save'
        },
        {
            id: 'digital-arrest',
            pillar: 'scams',
            kind: 'scenario',
            prompt: 'A video caller in a police uniform says an illegal parcel is in your name and you are under "Digital Arrest" — transfer ₹50,000 now. What do you do?',
            bubbleSender: 'Video Call · "Crime Branch"',
            bubbleText: 'Do not cut the call or tell your family. Transfer ₹50,000 as a refundable clearance deposit.',
            hint: 'Remember: do real police ever arrest people over WhatsApp or Skype?',
            options: [
                { val: 'safe', label: 'Hang up, tell family & call 1930' },
                { val: 'risk', label: 'Stay calm & transfer the deposit' },
                { val: 'partial', label: 'Stay on call to explain I am innocent' }
            ],
            rightTitle: 'Bravo! Fear did not fool you.',
            rightBody: '"Digital Arrest" does not exist in law. Disconnecting immediately breaks the pressure tactic and keeps your money safe.',
            wrongText: 'Staying on the video call gives scammers hours to scare and isolate you into transferring life savings.',
            fixText: 'Disconnect immediately, talk to a trusted family member, and report the number to 1930 or cybercrime.gov.in.',
            path: 'Golden rule: Disconnect immediately · Call 1930'
        },
        {
            id: 'email-2fa',
            pillar: 'accounts',
            kind: 'habit',
            prompt: 'Is your main Gmail / email protected with 2-Step Verification (App or Passkey)?',
            note: 'Think of your main email as the master key to every other account.',
            hint: 'Even if someone guesses your password, 2-Step stops them from getting in.',
            options: [
                { val: 'safe', label: "Yes, it's protected" },
                { val: 'partial', label: 'Not sure' },
                { val: 'risk', label: 'No, just a password' }
            ],
            rightTitle: 'Solid! Your master digital key is protected.',
            rightBody: 'Nobody can hit "Forgot Password" on your banking, shopping, or social accounts without passing your second lock.',
            wrongText: 'If someone gets into your Gmail, they can reset almost every other login you own within minutes.',
            fixText: 'Turn on 2-Step Verification using a Passkey or authenticator app and save your backup codes somewhere offline.',
            path: 'Google Account → Security → 2-Step Verification'
        },
        {
            id: 'friend-links',
            pillar: 'social',
            kind: 'scenario',
            prompt: 'A close friend suddenly sends "Is that you in this video?" with a strange link on WhatsApp. What do you do?',
            bubbleSender: 'Friend on WhatsApp',
            bubbleText: 'Hey is that you in this video?? Open it fast!',
            hint: 'What if your friend\'s own account was hacked before they sent this?',
            options: [
                { val: 'safe', label: 'Call my friend before tapping anything' },
                { val: 'risk', label: 'Tap & log in to check quickly' },
                { val: 'partial', label: 'Reply asking what it is' }
            ],
            rightTitle: 'Great instinct! You broke the hack chain.',
            rightBody: 'Checking on a normal phone call before clicking protects both you and everyone else in your contacts list.',
            wrongText: 'Scam links often spread from a friend\'s hacked account. Logging in through that link hands your account over too.',
            fixText: 'Never log in or enter an OTP from a link sent inside a chat message — call the person on a separate channel first.',
            path: 'Habit: Call first, click never'
        },
        {
            id: 'social-privacy',
            pillar: 'social',
            kind: 'habit',
            prompt: 'Have you set WhatsApp "Groups" to My Contacts so strangers cannot add you?',
            note: 'Stops random "double return stock tips" scam groups.',
            hint: 'Check Settings → Privacy → Groups on WhatsApp.',
            options: [
                { val: 'safe', label: 'Yes, My Contacts only' },
                { val: 'partial', label: 'Not sure' },
                { val: 'risk', label: 'No, anyone can add me' }
            ],
            rightTitle: 'Nice! Fewer spam and scam traps in your phone.',
            rightBody: 'Strangers cannot drop you into fake investment, crypto, or lottery groups full of paid actors.',
            wrongText: 'Open group settings let scammers quietly pull you into pressure-filled "stock tip" groups showing fake profits.',
            fixText: 'Set WhatsApp Groups and Last seen / About to My Contacts, and review privacy on Instagram/Facebook.',
            path: 'WhatsApp → Settings → Privacy → Groups → My Contacts'
        },
        {
            id: 'ai-voice',
            pillar: 'scams',
            kind: 'scenario',
            prompt: 'You get a panicked call sounding just like your child: "Had an accident, send ₹20,000 right now!" What do you do?',
            bubbleSender: 'Unknown Number · "Child\'s Voice"',
            bubbleText: 'Please send ₹20,000 right now, my phone battery is dying — do not tell anyone!',
            hint: 'AI can copy a voice from a 10-second Instagram reel or voice note.',
            options: [
                { val: 'safe', label: 'Hang up & call their saved number' },
                { val: 'risk', label: 'Send the money right away' },
                { val: 'partial', label: 'Ask a personal question on this call' }
            ],
            rightTitle: 'Spot-on! You just beat an AI voice scam.',
            rightBody: 'Hanging up and calling their real saved number exposes cloned-voice emergencies in seconds.',
            wrongText: 'Panicked urgency + realistic AI voice cloning makes it hard to verify anything while staying on the same call.',
            fixText: 'Always hang up, call back on their saved number, and agree on a simple 2-word family safe phrase at home.',
            path: 'Family step: Pick a 2-word safe word tonight'
        },
        {
            id: 'unique-pw',
            pillar: 'accounts',
            kind: 'habit',
            prompt: 'Do your main email and bank use a different password than shopping or fun apps?',
            note: 'You do not need to memorize passwords — your phone remembers them free.',
            hint: 'If one small shopping website leaks passwords, is your Gmail still safe?',
            options: [
                { val: 'safe', label: 'Yes, separate passwords' },
                { val: 'partial', label: 'I reuse a few' },
                { val: 'risk', label: 'No, mostly the same one' }
            ],
            rightTitle: 'Clean habit! One leak will not cascade.',
            rightBody: 'Keeping separate passwords isolates breaches so a leaked shopping site never unlocks your email or bank.',
            wrongText: 'Reusing passwords lets attackers try a single leaked password across your Gmail, UPI, and bank logins automatically.',
            fixText: 'Use Google Password Manager, Apple Passwords, or Bitwarden to generate unique 12+ character passwords.',
            path: 'Phone / Browser Settings → Passwords'
        },
        {
            id: 'apk-wifi',
            pillar: 'scams',
            kind: 'scenario',
            prompt: 'An unknown number sends "Wedding_Invite.apk" on WhatsApp saying "Open to see the venue." What do you do?',
            bubbleSender: 'Unknown WhatsApp Number',
            bubbleText: 'Please open this card for the wedding details — Wedding_Invite.apk (4.2 MB)',
            hint: 'Real wedding invites are photos or PDFs — never an .apk app file!',
            options: [
                { val: 'safe', label: 'Delete it without opening' },
                { val: 'risk', label: 'Open it to see whose wedding it is' },
                { val: 'partial', label: 'Save it & check later' }
            ],
            rightTitle: 'Smart catch! You blocked hidden malware.',
            rightBody: 'Refusing unknown .apk files stops hidden apps from silently reading your bank OTPs and forwarding messages.',
            wrongText: 'An .apk file is an Android app installer, not an image. Opening it installs spyware that can steal OTPs quietly.',
            fixText: 'Install apps only from Google Play Store or Apple App Store, and keep Google Play Protect scanning ON.',
            path: 'Play Store → Profile → Play Protect → ON'
        },
        {
            id: 'device-lock',
            pillar: 'accounts',
            kind: 'habit',
            prompt: 'Are a strong screen lock (6+ digits / biometric), auto-updates, and Find My Device ON?',
            note: 'Protects your bank apps and photos if your phone is lost or stolen.',
            hint: 'Check Find My Device on Android or Find My iPhone on Apple.',
            options: [
                { val: 'safe', label: 'Yes, all three are ON' },
                { val: 'partial', label: 'Maybe one or two' },
                { val: 'risk', label: 'No / never checked' }
            ],
            rightTitle: 'Great! You are covered even if your phone vanishes.',
            rightBody: 'Strong screen locks, fresh updates, and remote lock/erase keep banking apps protected on the move.',
            wrongText: 'Without Find My Device, a lost phone in a cab or market cannot be locked or wiped remotely.',
            fixText: 'Turn on a 6+ digit PIN or biometric lock, enable auto-updates, and verify Find My Device / Find My iPhone is active.',
            path: 'Phone Settings → Security & Privacy'
        }
    ];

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

    const defaultQueue = () => CARDS.map((c) => c.id);

    const cryptoShuffle = (arr) => {
        const out = arr.slice();
        const buf = new Uint32Array(1);
        for (let i = out.length - 1; i > 0; i -= 1) {
            window.crypto.getRandomValues(buf);
            const j = buf[0] % (i + 1);
            const tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
        }
        return out;
    };

    const buildOptionOrder = () => {
        const order = {};
        CARDS.forEach((c) => { order[c.id] = cryptoShuffle([0, 1, 2]); });
        return order;
    };

    const getOrderedOptions = (card, options) => {
        const seq = Array.isArray(state.optionOrder?.[card.id]) && state.optionOrder[card.id].length === options.length
            ? state.optionOrder[card.id]
            : options.map((_, i) => i);
        return seq.map((idx) => options[idx]).filter(Boolean);
    };

    const freshState = (lang = 'en') => ({
        lang,
        queue: defaultQueue(),
        optionOrder: buildOptionOrder(),
        pos: 0,
        answers: {},     // latest choice per card id: 'safe' | 'partial' | 'risk'
        fixed: {},       // habit/scenario ids user marked fixed on results
        requeued: {},    // ids saved for Retry Missed from results screen
        retriedWon: {},  // ids mastered on retry
        isRetryRun: false,
        name: ''
    });

    const loadState = () => {
        try {
            const raw = localStorage.getItem(STORAGE_SLOT);
            if (!raw) return freshState('en');
            const p = JSON.parse(raw);
            const validIds = new Set(CARDS.map((c) => c.id));
            const q = Array.isArray(p?.queue) && p.queue.length >= 1 && p.queue.length <= CARDS.length && new Set(p.queue).size === p.queue.length && p.queue.every((id) => validIds.has(id))
                ? p.queue
                : defaultQueue();
            const pos = Number.isInteger(p?.pos) ? Math.min(Math.max(p.pos, 0), q.length) : 0;
            const optOrd = isPlainObj(p?.optionOrder) ? p.optionOrder : buildOptionOrder();
            const isValidPerm3 = (arr) => Array.isArray(arr) && arr.length === 3 && new Set(arr).size === 3 && arr.every((v) => v === 0 || v === 1 || v === 2);
            CARDS.forEach((c) => {
                if (!isValidPerm3(optOrd[c.id])) optOrd[c.id] = cryptoShuffle([0, 1, 2]);
            });
            return {
                lang: (p?.lang === 'mr' || p?.lang === 'hi') ? p.lang : 'en',
                queue: q,
                optionOrder: optOrd,
                pos,
                answers: isPlainObj(p?.answers) ? p.answers : {},
                fixed: isPlainObj(p?.fixed) ? p.fixed : {},
                requeued: isPlainObj(p?.requeued) ? p.requeued : {},
                retriedWon: isPlainObj(p?.retriedWon) ? p.retriedWon : {},
                isRetryRun: Boolean(p?.isRetryRun),
                name: typeof p?.name === 'string' ? p.name.slice(0, 60) : ''
            };
        } catch {
            return freshState('en');
        }
    };

    const saveState = () => {
        try {
            localStorage.setItem(STORAGE_SLOT, JSON.stringify(state));
        } catch {}
    };

    let state = loadState();
    let listOpen = false;
    let hintOpen = false;
    let currentPicked = null; // selection shown on the active card right now
    let moreOpen = false;
    let optinChecked = false;
    let saveFeedback = '';

    // Anonymous privacy-first Cyber Safety funnel counter (zero PII, respects DNT/GPC, once per session)
    const trackFunnel = (eventType) => {
        try {
            if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
            const key = `cs_evt_${eventType}`;
            if (sessionStorage.getItem(key)) return;
            sessionStorage.setItem(key, '1');
            const device = window.matchMedia('(max-width: 768px)').matches ? 'mobile' : 'desktop';
            fetch('https://analytics.chinmaydhok.com/event', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                keepalive: true,
                body: JSON.stringify({ event_type: eventType, path: '/cyber-safety', device })
            }).catch(() => {});
        } catch {}
    };

    const d = () => (state.lang !== 'en' && window.CS_I18N && window.CS_I18N[state.lang]) || null;
    const pLabel = (pid) => {
        const dict = d();
        return (dict && dict.pillars && dict.pillars[pid]) || PILLAR_META[pid].label;
    };
    const cText = (card) => {
        const dict = d();
        return (dict && dict.cards && dict.cards[card.id]) || card;
    };
    const findCard = (id) => CARDS.find((c) => c.id === id) || CARDS[0];

    const effectiveVal = (id) => state.fixed[id] ? 'safe' : (state.answers[id] || null);
    const scoreOf = (val) => (val === 'safe' ? 100 : val === 'partial' ? 50 : val === 'risk' ? 0 : null);

    const computeSummary = () => {
        let answered = 0;
        let sum = 0;
        const pillarStats = Object.entries(PILLAR_META).map(([pid, meta]) => {
            const items = CARDS.filter((c) => c.pillar === pid);
            let pCount = 0;
            let pSum = 0;
            items.forEach((c) => {
                const sc = scoreOf(effectiveVal(c.id));
                if (sc !== null) {
                    pCount += 1;
                    pSum += sc;
                    answered += 1;
                    sum += sc;
                }
            });
            return { id: pid, label: pLabel(pid), color: meta.color, hex: meta.hex, answered: pCount, total: items.length, pct: pCount ? Math.round(pSum / pCount) : 0 };
        });
        const overall = answered ? Math.round(sum / CARDS.length) : 0;
        return { answered, overall, pillarStats };
    };

    const tierFor = (score) => {
        const dict = d();
        if (score >= 85) return { label: dict ? dict.tierGuardian : 'Cyber-Ready Guardian!', color: 'var(--c-code)', hex: '#81c995' };
        if (score >= 65) return { label: dict ? dict.tierSolid : 'Solid Foundation — Nice Work!', color: 'var(--c-cloud)', hex: '#8ab4f8' };
        if (score >= 40) return { label: dict ? dict.tierQuick : 'A Few Quick Wins Waiting', color: 'var(--c-grc)', hex: '#fdd663' };
        return { label: dict ? dict.tierTuneUp : "Let's Strengthen Together", color: 'var(--c-app)', hex: '#f28b82' };
    };

    const stageBar = document.getElementById('cs-stage-bar');
    const stepText = document.getElementById('cs-step-text');
    const progressFill = document.getElementById('cs-progress-fill');
    const viewToggle = document.getElementById('cs-view-toggle');
    const deckView = document.getElementById('cs-deck-view');
    const resultsView = document.getElementById('cs-results-view');
    const listView = document.getElementById('cs-list-view');
    const resetTop = document.getElementById('cs-reset-top');

    const EN_STATIC = {
        'cs-back-label': 'Back',
        'cs-title-start': 'Everyday Cyber ',
        'cs-title-accent': 'Safety Check',
        'cs-subtitle': '12 quick real-life cards — 6 scam moments & 6 phone checks. 100% private in your browser, no signup.',
        'cs-foot-privacy': '100% private · Saved only on your device',
        'cs-foot-em': 'Scammed? Call 1930 ↓',
        'cs-reset-top': 'Restart',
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
        const dict = d();
        document.documentElement.lang = state.lang;
        const map = dict ? {
            'cs-back-label': dict.back,
            'cs-title-start': dict.titleStart,
            'cs-title-accent': dict.titleAccent,
            'cs-subtitle': dict.subtitle,
            'cs-foot-privacy': dict.footPrivacy,
            'cs-foot-em': dict.footEm,
            'cs-reset-top': dict.restart,
            'cs-em-kicker': dict.emKicker,
            'cs-emergency-heading': dict.emHeading,
            'cs-em-badge': dict.emBadge,
            'cs-em1-t': dict.em1t,
            'cs-em1-d': dict.em1d,
            'cs-em2-t': dict.em2t,
            'cs-em2-d': dict.em2d,
            'cs-em3-t': dict.em3t,
            'cs-em3-d': dict.em3d,
            'cs-em4-t': dict.em4t,
            'cs-em4-d': dict.em4d,
            'cs-hl-india': dict.hlIndia,
            'cs-hl-india-sub': dict.hlIndiaSub
        } : EN_STATIC;
        Object.entries(map).forEach(([id, txt]) => {
            const node = document.getElementById(id);
            if (node && typeof txt === 'string') node.textContent = txt;
        });
        document.querySelectorAll('.cs-lang-pill').forEach((btn) => {
            const active = btn.dataset.lang === state.lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    };

    const downloadShieldCard = (btnLabelEl) => {
        const dict = d();
        const { answered, overall, pillarStats } = computeSummary();
        const tier = tierFor(overall);
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#0a0b0d';
        ctx.fillRect(0, 0, 1080, 1080);

        const grad = ctx.createLinearGradient(0, 0, 1080, 0);
        grad.addColorStop(0, '#ea4335');
        grad.addColorStop(0.3, '#d93b7a');
        grad.addColorStop(0.64, '#8b3fe6');
        grad.addColorStop(1, '#4285f4');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 12);

        ctx.fillStyle = '#15181d';
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(64, 72, 952, 936, 36);
        ctx.fill();
        ctx.stroke();

        const fontStack = "'Google Sans', 'Roboto', system-ui, sans-serif";
        ctx.fillStyle = '#8ab4f8';
        ctx.font = '600 22px monospace';
        ctx.fillText('CHINMAYDHOK.COM · CYBER SAFETY', 120, 152);

        ctx.fillStyle = '#f2f3f5';
        ctx.font = `700 46px ${fontStack}`;
        ctx.fillText((state.name || '').trim() || 'Everyday Cyber Safety', 120, 214);

        ctx.fillStyle = '#a3a9b2';
        ctx.font = `400 26px ${fontStack}`;
        ctx.fillText(dict ? dict.cardSubtitle : 'Personal Cyber Safety Shield Card', 120, 256);

        const cx = 250;
        const cy = 445;
        const r = 112;
        ctx.lineWidth = 22;
        ctx.strokeStyle = '#1b1f25';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = tier.hex;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, overall / 100));
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#f2f3f5';
        ctx.font = `700 72px ${fontStack}`;
        ctx.fillText(String(overall), cx, cy + 16);
        ctx.fillStyle = '#8e96a3';
        ctx.font = '500 22px monospace';
        ctx.fillText(`${answered}/${CARDS.length}`, cx, cy + 54);
        ctx.textAlign = 'left';

        ctx.fillStyle = tier.hex;
        ctx.font = `700 32px ${fontStack}`;
        ctx.fillText(tier.label, 420, 354);

        pillarStats.forEach((ps, idx) => {
            const y = 408 + idx * 54;
            ctx.fillStyle = '#f2f3f5';
            ctx.font = `600 22px ${fontStack}`;
            ctx.fillText(ps.label, 420, y);

            ctx.textAlign = 'right';
            ctx.fillStyle = '#a3a9b2';
            ctx.font = '600 20px monospace';
            ctx.fillText(`${ps.pct}%`, 952, y);
            ctx.textAlign = 'left';

            ctx.fillStyle = '#1b1f25';
            ctx.beginPath();
            ctx.roundRect(420, y + 12, 532, 14, 7);
            ctx.fill();

            const barW = Math.round((ps.pct / 100) * 532);
            if (barW > 0) {
                ctx.fillStyle = ps.hex;
                ctx.beginPath();
                ctx.roundRect(420, y + 12, barW, 14, 7);
                ctx.fill();
            }
        });

        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(120, 668);
        ctx.lineTo(952, 668);
        ctx.stroke();

        ctx.fillStyle = '#8ab4f8';
        ctx.font = '600 22px monospace';
        ctx.fillText(dict ? dict.cardRulesTitle : '3 GOLDEN RULES FOR FAMILY', 120, 720);

        ctx.fillStyle = '#f2f3f5';
        ctx.font = `500 26px ${fontStack}`;
        ctx.fillText(dict ? dict.cardRule1 : '1. Never enter your UPI PIN to receive money.', 120, 774);
        ctx.fillText(dict ? dict.cardRule2 : '2. Enable 2-Step Verification on WhatsApp & Email.', 120, 822);
        ctx.fillText(dict ? dict.cardRule3 : '3. Hang up on "Digital Arrest" or urgent OTP calls.', 120, 870);

        ctx.fillStyle = '#8e96a3';
        ctx.font = '500 21px monospace';
        ctx.fillText(dict ? dict.cardFooter : 'Free 90s Check: chinmaydhok.com/cyber-safety', 120, 950);
        ctx.textAlign = 'right';
        ctx.fillText(new Date().toISOString().slice(0, 10), 952, 950);

        const link = el('a', { href: canvas.toDataURL('image/png'), download: 'cyber-safety-card.png' });
        document.body.appendChild(link);
        link.click();
        link.remove();
        trackFunnel('cs_card_shared');

        if (btnLabelEl) {
            btnLabelEl.textContent = dict ? dict.downloadedBtn : 'PNG Downloaded ✓';
            window.setTimeout(() => {
                const cur = d();
                btnLabelEl.textContent = cur ? cur.downloadBtn : 'Download Shield Card (PNG)';
            }, 2200);
        }
    };

    const renderDeck = () => {
        const dict = d();
        const totalInQueue = state.queue.length;
        const isRetrySlot = Boolean(state.isRetryRun);
        const cardId = state.queue[state.pos];
        const card = findCard(cardId);
        const ct = cText(card);
        const meta = PILLAR_META[card.pillar];

        if (stepText) {
            const curNum = Math.min(state.pos + 1, totalInQueue);
            stepText.textContent = isRetrySlot
                ? `${dict ? dict.kindRetry : 'Retry'} ${curNum} / ${totalInQueue}`
                : (dict ? dict.cardOf(curNum, totalInQueue) : `Card ${curNum} of ${totalInQueue}`);
        }
        if (progressFill) {
            const pct = Math.round(((state.pos + (currentPicked ? 1 : 0)) / totalInQueue) * 100);
            progressFill.style.width = `${Math.min(pct, 100)}%`;
        }

        const article = el('article', { class: `cs-card cs-pillar-${card.pillar}` });

        // Head badges
        const head = el('div', { class: 'cs-card-head' });
        const badges = el('div', { class: 'cs-card-badges' });
        const pPill = el('span', { class: 'cs-pillar-pill' });
        pPill.append(
            meta.brand
                ? brandSvg(meta.brand, 15)
                : el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, meta.icon),
            el('span', {}, pLabel(card.pillar))
        );
        const kindTxt = isRetrySlot
            ? (dict ? dict.kindRetry : 'Retry Round')
            : (card.kind === 'scenario' ? (dict ? dict.kindScenario : 'Real-Life Moment') : (dict ? dict.kindHabit : 'Quick Phone Check'));
        badges.append(pPill, el('span', { class: `cs-kind-pill${isRetrySlot ? ' is-retry' : ''}` }, kindTxt));
        head.appendChild(badges);

        // Prompt & context bubble
        const promptWrap = el('div', { class: 'cs-prompt-wrap' });
        promptWrap.appendChild(el('h2', { class: 'cs-card-question' }, ct.prompt));

        if (card.kind === 'scenario' && ct.bubbleText) {
            const bubble = el('div', { class: 'cs-message-bubble' });
            bubble.append(
                el('span', { class: 'cs-bubble-sender' }, ct.bubbleSender || ''),
                el('p', { class: 'cs-bubble-text' }, ct.bubbleText)
            );
            promptWrap.appendChild(bubble);
        } else if (ct.note) {
            promptWrap.appendChild(el('p', { class: 'cs-habit-note' }, ct.note));
        }

        // Optional LearnLM hint before answering
        if (!currentPicked && ct.hint) {
            const hintBtn = el('button', { type: 'button', class: 'cs-hint-toggle', 'aria-expanded': String(hintOpen) });
            hintBtn.append(
                el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'lightbulb'),
                el('span', {}, dict ? dict.hintBtn : 'Need a hint?')
            );
            hintBtn.addEventListener('click', () => {
                hintOpen = !hintOpen;
                render();
            });
            promptWrap.appendChild(hintBtn);
            if (hintOpen) promptWrap.appendChild(el('div', { class: 'cs-hint-box' }, ct.hint));
        }

        // Clear shuffled choices inside the card
        const choices = el('div', { class: 'cs-choices', role: 'group', 'aria-label': ct.prompt });
        getOrderedOptions(card, ct.options).forEach((opt, idx) => {
            const isPicked = currentPicked === opt.val;
            const classes = ['cs-choice-btn'];
            if (currentPicked) {
                if (isPicked) classes.push(`is-picked-${opt.val}`);
                else classes.push('is-dim');
            }
            const btn = el('button', {
                type: 'button',
                class: classes.join(' '),
                'data-val': opt.val,
                'aria-pressed': String(isPicked),
                disabled: Boolean(currentPicked)
            });
            btn.append(el('span', {}, opt.label), el('span', { class: 'cs-choice-key', 'aria-hidden': 'true' }, String(idx + 1)));
            btn.addEventListener('click', () => handlePick(card, opt.val, isRetrySlot));
            choices.appendChild(btn);
        });

        article.append(head, promptWrap, choices);

        // Warm in-card feedback immediately after picking
        if (currentPicked) {
            const isSafe = currentPicked === 'safe';
            const fb = el('div', { class: `cs-feedback is-${currentPicked}`, role: 'status', 'aria-live': 'polite' });
            const fbHead = el('div', { class: 'cs-fb-head' });
            const iconName = isSafe ? 'verified' : (currentPicked === 'risk' ? 'shield' : 'tips_and_updates');
            const badgeText = isSafe
                ? (card.kind === 'habit'
                    ? (dict ? dict.habitYesBadge : 'Awesome! You are protected here')
                    : (isRetrySlot ? (dict ? dict.retryRightBadge : 'Nailed it on retry!') : (dict ? dict.rightBadge : 'Nice move!')))
                : (card.kind === 'habit'
                    ? (dict ? dict.habitGapBadge : 'Easy 2-minute win waiting')
                    : (currentPicked === 'risk'
                        ? (dict ? dict.wrongBadge : 'Hold on — that is the trap!')
                        : (dict ? dict.partialBadge : 'Good pause — one safer step')));
            fbHead.append(
                el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, iconName),
                el('span', {}, badgeText)
            );
            fb.appendChild(fbHead);

            if (isSafe) {
                const blk = el('div', { class: 'cs-fb-block' });
                blk.append(
                    el('span', { class: 'cs-fb-label' }, dict ? dict.howProtectedLabel : 'How you protected yourself'),
                    el('p', { class: 'cs-fb-text' }, `${ct.rightTitle} ${ct.rightBody}`)
                );
                fb.appendChild(blk);
            } else {
                const wrongBlk = el('div', { class: 'cs-fb-block' });
                wrongBlk.append(
                    el('span', { class: 'cs-fb-label' }, dict ? dict.whatWentWrongLabel : 'What can go wrong'),
                    el('p', { class: 'cs-fb-text' }, ct.wrongText)
                );
                const fixBlk = el('div', { class: 'cs-fb-block' });
                fixBlk.append(
                    el('span', { class: 'cs-fb-label' }, dict ? dict.howToFixLabel : 'How to get safe today'),
                    el('p', { class: 'cs-fb-text' }, ct.fixText),
                    el('span', { class: 'cs-fix-path' }, ct.path)
                );
                fb.append(wrongBlk, fixBlk);

                if (!isSafe && !isRetrySlot) {
                    const rq = el('span', { class: 'cs-requeue-note' });
                    rq.append(
                        el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'replay'),
                        el('span', {}, dict ? dict.requeuedNote : 'You can retry this card right after seeing your score.')
                    );
                    fb.appendChild(rq);
                }
            }

            const src = OFFICIAL_INCIDENTS[card.id];
            if (src) {
                const sn = el('div', { class: 'cs-source-note' });
                sn.append(
                    el('strong', {}, `${dict ? dict.officialSourceLabel : 'Official source:'} `),
                    document.createTextNode(`${src.fact} `),
                    el('a', { href: src.url, target: '_blank', rel: 'noopener noreferrer' }, src.label)
                );
                fb.appendChild(sn);
            }
            article.appendChild(fb);
        }

        // Prev / Next row
        const nav = el('div', { class: 'cs-card-nav' });
        const prevBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm', disabled: state.pos === 0 });
        prevBtn.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'arrow_back'),
            el('span', {}, dict ? dict.prevBtn : 'Back')
        );
        prevBtn.addEventListener('click', () => {
            if (state.pos > 0) {
                state.pos -= 1;
                hintOpen = false;
                currentPicked = state.answers[state.queue[state.pos]] || null;
                saveState();
                render();
            }
        });

        const isLast = state.pos === totalInQueue - 1;
        const nextBtn = el('button', {
            type: 'button',
            class: `btn btn-sm ${currentPicked ? 'btn-primary' : 'btn-secondary'}`,
            disabled: !currentPicked
        });
        nextBtn.append(
            el('span', {}, isLast ? (dict ? dict.seeResults : 'See My Score') : (dict ? dict.nextBtn : 'Next Card')),
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, isLast ? 'verified_user' : 'arrow_forward')
        );
        nextBtn.addEventListener('click', advanceCard);

        nav.append(prevBtn, nextBtn);
        article.appendChild(nav);

        deckView.replaceChildren(article);
    };

    const handlePick = (card, val, isRetrySlot) => {
        if (currentPicked) return;
        const wasFirst = Object.keys(state.answers).length === 0;
        currentPicked = val;
        state.answers[card.id] = val;
        if (wasFirst) trackFunnel('cs_started');
        if (Object.keys(state.answers).length >= CARDS.length) trackFunnel('cs_completed');
        if (val === 'safe') {
            if (isRetrySlot) state.retriedWon[card.id] = true;
            delete state.fixed[card.id];
            delete state.requeued[card.id];
        } else if (!isRetrySlot) {
            state.requeued[card.id] = true;
        }
        saveState();
        render();
    };

    const advanceCard = () => {
        if (!currentPicked) return;
        state.pos += 1;
        hintOpen = false;
        currentPicked = null;
        saveState();
        render();
        const section = document.getElementById('cs-test-section');
        if (section && state.pos < state.queue.length) {
            section.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
        }
    };

    const renderResults = () => {
        const dict = d();
        const { answered, overall, pillarStats } = computeSummary();
        const tier = tierFor(overall);

        if (stepText) stepText.textContent = `${answered} / ${CARDS.length}`;
        if (progressFill) progressFill.style.width = '100%';

        const gaps = CARDS.filter((c) => state.answers[c.id] === 'risk' || state.answers[c.id] === 'partial');
        const unfixed = gaps.filter((c) => !state.fixed[c.id]);
        const nailed = CARDS.filter((c) => effectiveVal(c.id) === 'safe');

        const wrap = el('section', { class: 'cs-results-card' });
        wrap.appendChild(el('div', { class: 'aaa-spectrum-rule', 'aria-hidden': 'true' }));
        const inner = el('div', { class: 'cs-results-inner' });

        // Hero ring + message
        const hero = el('div', { class: 'cs-results-hero' });
        const gauge = el('div', { class: 'cs-gauge-wrap' });
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'cs-gauge-svg');
        svg.setAttribute('viewBox', '0 0 144 144');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', `Shield score ${overall} out of 100`);

        const track = document.createElementNS(svgNS, 'circle');
        track.setAttribute('class', 'cs-gauge-track');
        track.setAttribute('cx', '72');
        track.setAttribute('cy', '72');
        track.setAttribute('r', '60');
        track.setAttribute('fill', 'none');
        track.setAttribute('stroke-width', '12');

        const fill = document.createElementNS(svgNS, 'circle');
        fill.setAttribute('class', 'cs-gauge-fill');
        fill.setAttribute('cx', '72');
        fill.setAttribute('cy', '72');
        fill.setAttribute('r', '60');
        fill.setAttribute('fill', 'none');
        fill.setAttribute('stroke-width', '12');
        fill.setAttribute('stroke-dasharray', String(CIRCUMFERENCE));
        fill.setAttribute('stroke-dashoffset', String(CIRCUMFERENCE * (1 - overall / 100)));
        fill.setAttribute('transform', 'rotate(-90 72 72)');
        fill.style.stroke = tier.color;
        svg.append(track, fill);

        const center = el('div', { class: 'cs-gauge-center' });
        center.append(el('strong', {}, String(overall)), el('span', {}, '/ 100'));
        gauge.append(svg, center);

        const preparedEl = el('p', { class: 'cs-prepared-for', hidden: !(state.name || '').trim() });
        const syncPreparedText = () => {
            const nm = (state.name || '').trim();
            if (nm) {
                preparedEl.hidden = false;
                preparedEl.textContent = dict ? dict.preparedFor(nm) : `Customized for ${nm}`;
            } else {
                preparedEl.hidden = true;
                preparedEl.textContent = '';
            }
        };
        syncPreparedText();

        const sum = el('div', { class: 'cs-results-summary' });
        sum.append(
            el('p', { class: 'cs-kicker' }, dict ? dict.resultsKicker : 'Test Complete'),
            preparedEl,
            el('h2', {}, tier.label),
            el('p', {}, unfixed.length
                ? (dict ? dict.resultsSub(nailed.length, unfixed.length) : `You nailed ${nailed.length} out of ${CARDS.length}. Below are ${unfixed.length} easy 2-minute steps to protect the rest.`)
                : (dict ? dict.resultsPerfect : 'Awesome! You nailed all 12 everyday safety checks. Share this with a parent or friend to help protect them too.'))
        );
        hero.append(gauge, sum);

        // 4 compact pillar bars
        const bars = el('div', { class: 'cs-pillar-bars' });
        pillarStats.forEach((ps) => {
            const row = el('div', { class: 'cs-bar-row' });
            const meta = el('div', { class: 'cs-bar-meta' });
            meta.append(el('strong', {}, ps.label), el('span', { class: 'cs-bar-pct' }, `${ps.pct}%`));
            const trk = el('div', { class: 'cs-bar-track' });
            const fl = el('div', { class: 'cs-bar-fill' });
            fl.style.width = `${ps.pct}%`;
            fl.style.background = ps.color;
            trk.appendChild(fl);
            row.append(meta, trk);
            bars.appendChild(row);
        });

        // 2 primary share actions
        const primary = el('div', { class: 'cs-primary-actions' });
        const dlBtn = el('button', { type: 'button', class: 'btn btn-primary' });
        const dlLabel = el('span', {}, dict ? dict.downloadBtn : 'Download Shield Card (PNG)');
        dlBtn.append(el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'download'), dlLabel);
        dlBtn.addEventListener('click', () => downloadShieldCard(dlLabel));

        const shBtn = el('button', { type: 'button', class: 'btn btn-secondary' });
        const shLabel = el('span', {}, dict ? dict.shareBtn : 'Copy for WhatsApp');
        shBtn.append(brandSvg('whatsapp', 16), shLabel);
        shBtn.addEventListener('click', async () => {
            const cleanName = (state.name || '').trim();
            const headLine = cleanName ? `${cleanName} — Cyber Safety Score: ${overall}/100 (${tier.label})` : `Everyday Cyber Safety Score: ${overall}/100 (${tier.label})`;
            const msg = [
                headLine,
                '',
                '3 Golden Rules for family:',
                '1. Never enter your UPI PIN to receive money.',
                '2. Turn on 2-Step Verification on WhatsApp & Email.',
                '3. Hang up on "Digital Arrest" or urgent OTP calls.',
                '',
                'Try the free 90s test: https://chinmaydhok.com/cyber-safety'
            ].join('\n');
            try {
                await navigator.clipboard.writeText(msg);
                trackFunnel('cs_card_shared');
                shLabel.textContent = dict ? dict.shareCopied : 'Copied! Share on WhatsApp';
                window.setTimeout(() => {
                    const cur = d();
                    shLabel.textContent = cur ? cur.shareBtn : 'Copy for WhatsApp';
                }, 2200);
            } catch {
                shLabel.textContent = 'chinmaydhok.com/cyber-safety';
            }
        });
        if (unfixed.length) {
            const retryBtn = el('button', { type: 'button', class: 'btn btn-primary' });
            retryBtn.append(
                el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'replay'),
                el('span', {}, dict ? dict.retryMissedBtn(unfixed.length) : `Retry Missed (${unfixed.length})`)
            );
            retryBtn.addEventListener('click', () => {
                unfixed.forEach((c) => { state.optionOrder[c.id] = cryptoShuffle([0, 1, 2]); });
                state.queue = unfixed.map((c) => c.id);
                state.pos = 0;
                state.isRetryRun = true;
                listOpen = false;
                hintOpen = false;
                currentPicked = null;
                saveState();
                render();
                const sec = document.getElementById('cs-test-section');
                if (sec) sec.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
            });
            primary.appendChild(retryBtn);
        }
        const retakeBtn = el('button', { type: 'button', class: 'btn btn-secondary' });
        retakeBtn.append(
            el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'restart_alt'),
            el('span', {}, dict ? dict.retakeBtn : 'Retake All 12')
        );
        retakeBtn.addEventListener('click', () => {
            const keepLang = state.lang;
            state = freshState(keepLang);
            listOpen = false;
            hintOpen = false;
            currentPicked = null;
            optinChecked = false;
            saveFeedback = '';
            saveState();
            render();
            const sec = document.getElementById('cs-test-section');
            if (sec) sec.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
        });
        primary.append(dlBtn, shBtn, retakeBtn);

        // Visible Personalize Shield Card + Optional Permission to Save (zero hidden details!)
        const pBox = el('div', { class: 'cs-personalize-box' });
        const pHead = el('div', { class: 'cs-personalize-head' });
        pHead.append(
            el('strong', {}, dict ? dict.personalizeTitle : 'Personalize your Shield Card (optional)'),
            el('span', {}, dict ? dict.personalizeSub : 'Add your name to customize your result & downloadable PNG card instantly.')
        );

        const pRow = el('div', { class: 'cs-personalize-row' });
        const nInput = el('input', {
            id: 'cs-participant-name',
            class: 'cs-name-input',
            type: 'text',
            maxlength: '60',
            'aria-label': dict ? dict.nameLabel : 'Your name (optional)',
            placeholder: dict ? dict.namePlaceholder : 'Enter your name for your Shield Card',
            value: state.name || ''
        });
        nInput.addEventListener('input', () => {
            state.name = nInput.value.trim().slice(0, 60);
            syncPreparedText();
            saveState();
        });

        const saveBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm' }, dict ? dict.saveBtn : 'Save Result');
        pRow.append(nInput, saveBtn);

        const optLbl = el('label', { class: 'cs-optin-row', for: 'cs-optin-save' });
        const optCb = el('input', { id: 'cs-optin-save', type: 'checkbox', checked: optinChecked });
        optCb.addEventListener('change', () => { optinChecked = optCb.checked; });
        optLbl.append(
            optCb,
            el('span', {}, dict ? dict.optinText : 'Permission to save my name & score in Chinmay’s private Cyber Safety log (optional · zero IP/email/cookies · auto-deleted after 90 days).')
        );

        const statusEl = el('p', { class: 'cs-save-status', role: 'status', 'aria-live': 'polite', hidden: !saveFeedback }, saveFeedback);
        saveBtn.addEventListener('click', async () => {
            const cur = d();
            if (!optCb.checked) {
                saveFeedback = cur ? cur.needConsentMsg : 'Check the permission box above if you want to save (totally optional — you can still download your card without saving!).';
                statusEl.hidden = false;
                statusEl.textContent = saveFeedback;
                return;
            }
            const pillarScores = {};
            pillarStats.forEach((ps) => { pillarScores[ps.id] = ps.pct; });
            saveBtn.disabled = true;
            saveBtn.textContent = cur ? cur.savingBtn : 'Saving…';
            try {
                const res = await fetch('https://analytics.chinmaydhok.com/cyber-safety-save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        consent: true,
                        display_name: (state.name || '').trim().slice(0, 60),
                        score: overall,
                        tier: tier.label,
                        answered_count: answered,
                        pillar_scores: pillarScores
                    })
                });
                const body = await res.json().catch(() => ({}));
                if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`);
                saveFeedback = cur ? cur.savedOkMsg : 'Saved! Stored without IP/email/cookies and auto-deleted after 90 days.';
                saveBtn.textContent = cur ? cur.savedBtn : 'Saved ✓';
            } catch (err) {
                saveFeedback = `Could not save right now (${err.message || 'network error'}). Your card stays saved on this device.`;
                saveBtn.textContent = cur ? cur.saveBtn : 'Save Result';
            } finally {
                statusEl.hidden = false;
                statusEl.textContent = saveFeedback;
                saveBtn.disabled = false;
            }
        });

        pBox.append(pHead, pRow, optLbl, statusEl);
        inner.append(hero, bars, pBox, primary);

        // Fixes section (only missed/not-yet cards)
        if (gaps.length) {
            const fBlk = el('div', { class: 'cs-summary-block' });
            fBlk.appendChild(el('h3', {}, dict ? dict.fixesTitle(unfixed.length) : `Quick fixes to do today (${unfixed.length} left)`));
            const fList = el('div', { class: 'cs-fix-list' });
            gaps.forEach((c) => {
                const ct = cText(c);
                const isFixed = Boolean(state.fixed[c.id]);
                const item = el('div', { class: `cs-fix-item${isFixed ? ' is-fixed' : ''}` });
                const copy = el('div', { class: 'cs-fix-copy' });
                copy.append(
                    el('strong', {}, `${pLabel(c.pillar)}: ${ct.fixText}`),
                    el('span', { class: 'cs-fix-path' }, ct.path)
                );
                const tog = el('button', { type: 'button', class: 'cs-fix-toggle' }, isFixed ? (dict ? dict.undoFix : 'Undo') : (dict ? dict.markFixed : 'Mark fixed ✓'));
                tog.addEventListener('click', () => {
                    if (state.fixed[c.id]) delete state.fixed[c.id];
                    else state.fixed[c.id] = true;
                    saveState();
                    render();
                });
                item.append(copy, tog);
                fList.appendChild(item);
            });
            fBlk.appendChild(fList);
            inner.appendChild(fBlk);
        }

        // Nailed section
        if (nailed.length) {
            const nBlk = el('div', { class: 'cs-summary-block' });
            nBlk.appendChild(el('h3', {}, dict ? dict.nailedTitle(nailed.length) : `What you nailed (${nailed.length})`));
            const ul = el('ul', { class: 'cs-nailed-list' });
            nailed.forEach((c) => {
                const ct = cText(c);
                const li = el('li');
                li.append(
                    el('span', { class: 'material-symbols-rounded notranslate', translate: 'no', 'aria-hidden': 'true' }, 'check_circle'),
                    el('span', {}, ct.rightTitle)
                );
                ul.appendChild(li);
            });
            nBlk.appendChild(ul);
            inner.appendChild(nBlk);
        }

        const quiet = el('div', { class: 'cs-quiet-links' });
        const printBtn = el('button', { type: 'button', class: 'cs-text-btn' }, dict ? dict.printBtn : 'Print card');
        printBtn.addEventListener('click', () => window.print());
        const aegisBtn = el('button', { type: 'button', class: 'cs-text-btn' }, dict ? dict.askBtn : 'Ask Aegis about a message');
        aegisBtn.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('secbot:open', {
                detail: { tab: 'ask', prompt: 'How can I spot a UPI, WhatsApp, or Digital Arrest scam?' }
            }));
        });
        quiet.append(printBtn, aegisBtn);
        inner.appendChild(quiet);

        // Funnel CTA into the full 24-card interactive lab on CyberSkills Academy
        const cta = el('div', { class: 'cs-academy-cta' });
        const ctaCopy = el('div', { class: 'cs-academy-copy' });
        ctaCopy.append(
            el('p', { class: 'cs-kicker' }, dict ? dict.academyKicker : 'Next Step · Go Deeper'),
            el('strong', {}, dict ? dict.academyTitle : 'Ready for the full 24-card interactive lab?'),
            el('span', {}, dict ? dict.academyDesc : 'Practice deeper real-world scenarios, official case studies & hands-on security labs inside CyberSkills Academy (invite-only early access).')
        );
        const ctaBtn = el('a', {
            class: 'btn btn-primary btn-sm',
            href: 'https://learning.chinmaydhok.com/awareness/',
            target: '_blank',
            rel: 'noopener noreferrer'
        }, dict ? dict.academyBtn : 'Explore CyberSkills Academy ↗');
        cta.append(ctaCopy, ctaBtn);
        inner.appendChild(cta);

        wrap.appendChild(inner);
        resultsView.replaceChildren(wrap);
    };

    const renderListView = () => {
        const dict = d();
        const wrap = el('div', { class: 'cs-list-wrap' });
        CARDS.forEach((c, idx) => {
            const ct = cText(c);
            const item = el('article', { class: `cs-list-item cs-pillar-${c.pillar}` });
            const head = el('div', { class: 'cs-list-item-head' });
            head.append(
                el('span', { class: 'cs-pillar-pill' }, `${String(idx + 1).padStart(2, '0')} · ${pLabel(c.pillar)}`),
                el('span', { class: 'cs-kind-pill' }, c.kind === 'scenario' ? (dict ? dict.kindScenario : 'Real-Life Moment') : (dict ? dict.kindHabit : 'Phone Check'))
            );
            item.append(
                head,
                el('h3', {}, ct.prompt),
                el('p', {}, ct.fixText),
                el('span', { class: 'cs-fix-path' }, ct.path)
            );
            wrap.appendChild(item);
        });
        listView.replaceChildren(wrap);
    };

    const render = () => {
        const dict = d();
        const isDone = state.pos >= state.queue.length;
        if (viewToggle) {
            viewToggle.textContent = listOpen
                ? (dict ? dict.backToCards : '← Back to card test')
                : (dict ? dict.viewList : 'View all 12 as list');
        }
        deckView.hidden = listOpen || isDone;
        resultsView.hidden = listOpen || !isDone;
        listView.hidden = !listOpen;
        if (stageBar) stageBar.hidden = false;

        if (listOpen) renderListView();
        else if (isDone) renderResults();
        else renderDeck();
    };

    document.querySelectorAll('.cs-lang-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            state.lang = (lang === 'mr' || lang === 'hi') ? lang : 'en';
            saveState();
            applyStaticLang();
            render();
        });
    });

    if (viewToggle) {
        viewToggle.addEventListener('click', () => {
            listOpen = !listOpen;
            render();
        });
    }

    if (resetTop) {
        resetTop.addEventListener('click', () => {
            const keepLang = state.lang;
            state = freshState(keepLang);
            listOpen = false;
            hintOpen = false;
            currentPicked = null;
            optinChecked = false;
            saveFeedback = '';
            saveState();
            render();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (listOpen || state.pos >= state.queue.length) return;
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const card = findCard(state.queue[state.pos]);
        const ct = cText(card);
        if (!currentPicked && ['1', '2', '3'].includes(e.key)) {
            const opt = getOrderedOptions(card, ct.options)[Number(e.key) - 1];
            if (opt) handlePick(card, opt.val, Boolean(state.isRetryRun));
        } else if (currentPicked && (e.key === 'ArrowRight' || (e.key === 'Enter' && target.tagName !== 'BUTTON'))) {
            advanceCard();
        }
    });

    // Restore pick if returning to a card mid-session
    if (state.pos < state.queue.length) {
        const curId = state.queue[state.pos];
        currentPicked = (!state.isRetryRun && state.answers[curId]) ? state.answers[curId] : null;
    }

    applyStaticLang();
    render();
})();
