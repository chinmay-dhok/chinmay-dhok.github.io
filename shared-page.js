/* ==========================================================================
   Chinmay Dhok — Shared Internal Pages Script (Zero Inline JS, Strict CSP)
   Handles theme sync, sticky navbar, mobile drawer, reveals, copy buttons, SW
   ========================================================================== */

(() => {
    'use strict';

    document.documentElement.classList.add('js-ready');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Theme Toggle (shares localStorage 'theme' key with index.html)
    const themeToggle = document.getElementById('theme-toggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
        const valid = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', valid);
        document.body.setAttribute('data-theme', valid);
        if (metaTheme) {
            metaTheme.setAttribute('content', valid === 'dark' ? '#0a0b0d' : '#ffffff');
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', valid === 'light' ? 'true' : 'false');
            themeToggle.setAttribute('aria-label', valid === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        }
    };

    const saved = (() => {
        try { return localStorage.getItem('theme'); } catch { return null; }
    })();
    applyTheme(saved === 'light' ? 'light' : 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch { /* ignore */ }
        });
    }

    // 2. Sticky Navbar Scroll State + 120Hz Smooth-Scroll Transition Guard
    const navbar = document.querySelector('.navbar');
    let ticking = false;
    let scrollEndTimer = null;
    const onScroll = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        document.documentElement.classList.add('is-scrolling');
        if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
        scrollEndTimer = window.setTimeout(() => {
            document.documentElement.classList.remove('is-scrolling');
        }, 120);
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();

    // 3. Accessible Clipped Mobile Drawer
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('drawer-close-btn');
    const portal = document.getElementById('drawer-portal');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('nav-overlay');
    const desktopMq = window.matchMedia('(min-width: 861px)');

    const setDrawer = (open) => {
        if (!portal || !drawer || !menuBtn) return;
        const shouldOpen = Boolean(open && !desktopMq.matches);
        portal.classList.toggle('active', shouldOpen);
        portal.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
        drawer.inert = !shouldOpen;
        document.body.style.overflow = shouldOpen ? 'hidden' : '';
        menuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
        if (shouldOpen && closeBtn) window.setTimeout(() => closeBtn.focus(), 50);
    };

    setDrawer(false);
    if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(!portal.classList.contains('active')));
    if (closeBtn) closeBtn.addEventListener('click', () => { setDrawer(false); menuBtn?.focus(); });
    if (overlay) overlay.addEventListener('click', () => setDrawer(false));
    if (drawer) drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    desktopMq.addEventListener('change', () => setDrawer(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && portal?.classList.contains('active')) {
            setDrawer(false);
            menuBtn?.focus();
        }
    });

    // 4. Scroll Reveal (safe fallback)
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.01, rootMargin: '0px 0px 48px 0px' });
        document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }

    // 5. Copy-to-Clipboard Buttons (replaces inline onclick handlers for strict CSP)
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const targetId = btn.dataset.copyTarget;
            const el = document.getElementById(targetId);
            if (!el) return;
            const text = (el.innerText || el.textContent || '').trim();
            try {
                await navigator.clipboard.writeText(text);
                const icon = btn.querySelector('.material-symbols-rounded');
                const label = btn.querySelector('.copy-label');
                const origIcon = icon ? icon.textContent : '';
                const origLabel = label ? label.textContent : '';
                if (icon) icon.textContent = 'check';
                if (label) label.textContent = 'Copied';
                window.setTimeout(() => {
                    if (icon) icon.textContent = origIcon;
                    if (label) label.textContent = origLabel;
                }, 1800);
            } catch {
                // Clipboard unavailable in restricted context
            }
        });
    });

    // 6. Service Worker Registration (root-relative so nested /sparks/* pages work)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/service-worker.js').catch(() => {});
    }

    // 7. First-Party Analytics Beacon (excludes /analytics dashboard & respects opt-out)
    const TELEMETRY_KEY = 'cd_telemetry_optout';
    const isTelemetryOff = () => {
        try {
            if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return true;
            return localStorage.getItem(TELEMETRY_KEY) === '1';
        } catch {
            return false;
        }
    };
    const telemetryBtn = document.getElementById('cd-telemetry-toggle');
    if (telemetryBtn) {
        const syncTelemetryBtn = () => {
            const off = isTelemetryOff();
            telemetryBtn.textContent = off ? 'Telemetry: Off — Click to Enable' : 'Telemetry: On — Click to Disable';
            telemetryBtn.setAttribute('aria-pressed', String(off));
        };
        syncTelemetryBtn();
        telemetryBtn.addEventListener('click', () => {
            const nextOff = !isTelemetryOff();
            try {
                if (nextOff) localStorage.setItem(TELEMETRY_KEY, '1');
                else localStorage.removeItem(TELEMETRY_KEY);
            } catch {}
            syncTelemetryBtn();
        });
    }
    if (/^(www\.)?chinmaydhok\.com$/.test(window.location.hostname) && !/^\/analytics(\.html)?$/.test(window.location.pathname) && !isTelemetryOff()) {
        const sendEvent = (eventType) => {
            try {
                fetch('https://analytics.chinmaydhok.com/event', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event_type: eventType,
                        path: window.location.pathname || '/',
                        device: window.innerWidth <= 860 ? 'mobile' : 'desktop',
                        referrer: document.referrer || ''
                    }),
                    keepalive: true
                }).catch(() => {});
            } catch {}
        };
        sendEvent('pageview');
        try {
            const sp = new URLSearchParams(window.location.search);
            ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => {
                const v = sp.get(k);
                if (v) sessionStorage.setItem(`cd_${k}`, v.slice(0, 64));
            });
            const isStandaloneNow = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
            if (isStandaloneNow && !sessionStorage.getItem('cd_pwa_launch_sent')) {
                sessionStorage.setItem('cd_pwa_launch_sent', '1');
                sendEvent('pwa_launch_standalone');
            }
        } catch {}
        window.addEventListener('appinstalled', () => sendEvent('pwa_install'));
        document.addEventListener('click', (e) => {
            const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            const href = (a.getAttribute('href') || '').toLowerCase();
            if (href.endsWith('.pdf') && href.includes('resume')) sendEvent('resume_download');
            else if (a.classList.contains('link-card') || a.classList.contains('compact-dir-row') || a.classList.contains('spark-row')) {
                sendEvent('project_click');
            }
        });
    }

    // 8. Ecosystem App Switcher (injected into .navbar .nav-actions) & Standalone Dock
    const ECO_SVG_NS = 'http://www.w3.org/2000/svg';
    const ECO_ICONS = {
        grid: ['M4 4h4v4H4z', 'M10 4h4v4h-4z', 'M16 4h4v4h-4z', 'M4 10h4v4H4z', 'M10 10h4v4h-4z', 'M16 10h4v4h-4z', 'M4 16h4v4H4z', 'M10 16h4v4h-4z', 'M16 16h4v4h-4z'],
        globe: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z', 'M2 12h20', 'M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z'],
        cloud: ['M17.5 19H7a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8Z'],
        school: ['m2 10 10-5 10 5-10 5-10-5Z', 'M6 12v5c3 3 9 3 12 0v-5'],
        pulse: ['M3 12h4l3-7 4 14 3-7h4']
    };
    const makeEcoIcon = (name, size = 18) => {
        const svg = document.createElementNS(ECO_SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '1.9');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        (ECO_ICONS[name] || ECO_ICONS.globe).forEach((d) => {
            const p = document.createElementNS(ECO_SVG_NS, 'path');
            p.setAttribute('d', d);
            svg.appendChild(p);
        });
        return svg;
    };

    const navActions = document.querySelector('.navbar .nav-actions');
    if (navActions && !document.getElementById('eco-switcher-wrap')) {
        const wrap = document.createElement('div');
        wrap.className = 'eco-switcher-wrap';
        wrap.id = 'eco-switcher-wrap';

        const btn = document.createElement('button');
        btn.id = 'eco-switcher-btn';
        btn.type = 'button';
        btn.className = 'icon-btn eco-switcher-btn';
        btn.setAttribute('aria-label', 'Open ecosystem app switcher');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'menu');
        btn.setAttribute('aria-controls', 'eco-switcher-menu');
        btn.title = 'Ecosystem apps';
        const dots = document.createElementNS(ECO_SVG_NS, 'svg');
        dots.setAttribute('viewBox', '0 0 24 24');
        dots.setAttribute('width', '18');
        dots.setAttribute('height', '18');
        dots.setAttribute('fill', 'currentColor');
        dots.setAttribute('aria-hidden', 'true');
        [[5, 5], [12, 5], [19, 5], [5, 12], [12, 12], [19, 12], [5, 19], [12, 19], [19, 19]].forEach(([cx, cy]) => {
            const c = document.createElementNS(ECO_SVG_NS, 'circle');
            c.setAttribute('cx', String(cx));
            c.setAttribute('cy', String(cy));
            c.setAttribute('r', '2');
            dots.appendChild(c);
        });
        btn.appendChild(dots);

        const menu = document.createElement('div');
        menu.id = 'eco-switcher-menu';
        menu.className = 'eco-menu';
        menu.setAttribute('role', 'menu');
        menu.setAttribute('aria-label', 'Chinmay Ecosystem switcher');
        menu.hidden = true;

        const heading = document.createElement('div');
        heading.className = 'eco-menu-head';
        const hLogo = document.createElement('img');
        hLogo.src = '/icons/logo.svg';
        hLogo.width = 18;
        hLogo.height = 18;
        hLogo.alt = '';
        heading.append(hLogo, document.createTextNode('Chinmay Ecosystem'));

        const isEcoMobileOrApp = () =>
            window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true ||
            window.matchMedia('(max-width: 860px)').matches ||
            /ChinmayOSAndroid/i.test(navigator.userAgent);

        const grid = document.createElement('div');
        grid.className = 'eco-menu-grid';
        [
            { label: 'Chinmay OS', sub: 'Launcher', href: 'https://app.chinmaydhok.com/', icon: 'grid', current: false, ext: true },
            { label: 'Portfolio', sub: 'Current', href: '/', icon: 'globe', current: true, ext: false },
            { label: 'Chinmay Hub', sub: 'Google SSO', href: 'https://hub.chinmaydhok.com/', icon: 'cloud', current: false, ext: true },
            { label: 'Learning', sub: 'Invite SSO', href: 'https://learning.chinmaydhok.com/', icon: 'school', current: false, ext: true },
            { label: 'Live Status', sub: '15m Uptime', href: 'https://status.chinmaydhok.com/', icon: 'pulse', current: false, ext: true }
        ].forEach((it) => {
            const a = document.createElement('a');
            a.className = `eco-menu-tile${it.current ? ' is-current' : ''}`;
            a.href = it.href;
            a.setAttribute('role', 'menuitem');
            if (it.current) a.setAttribute('aria-current', 'page');
            if (it.ext) {
                a.rel = 'noopener noreferrer';
                if (!isEcoMobileOrApp()) a.target = '_blank';
            }
            const icoWrap = document.createElement('span');
            icoWrap.className = 'eco-menu-ico';
            icoWrap.appendChild(makeEcoIcon(it.icon, 17));
            const title = document.createElement('strong');
            title.textContent = it.label;
            const sub = document.createElement('span');
            sub.className = 'eco-menu-sub';
            sub.textContent = it.sub;
            a.append(icoWrap, title, sub);
            grid.appendChild(a);
        });

        const quick = document.createElement('div');
        quick.className = 'eco-menu-quick';
        [
            { label: 'Playbook', href: '/strategic-playbook' },
            { label: 'Job Prep', href: '/job-prep' },
            { label: 'Cyber Safety', href: '/cyber-safety' },
            { label: 'Gemini Tasks', href: '/gemini-spark' }
        ].forEach((q) => {
            const a = document.createElement('a');
            a.className = 'eco-menu-chip';
            a.href = q.href;
            a.setAttribute('role', 'menuitem');
            a.textContent = q.label;
            quick.appendChild(a);
        });

        menu.append(heading, grid, quick);
        wrap.append(btn, menu);
        const toggleRef = document.getElementById('theme-toggle');
        if (toggleRef && toggleRef.parentNode === navActions) {
            navActions.insertBefore(wrap, toggleRef);
        } else {
            navActions.appendChild(wrap);
        }

        const getMenuItems = () => Array.from(menu.querySelectorAll('[role="menuitem"]'));
        const setOpen = (open, restore = false, focusPos = 'first') => {
            menu.hidden = !open;
            btn.setAttribute('aria-expanded', String(open));
            if (open) {
                const items = getMenuItems();
                const target = focusPos === 'last' ? items[items.length - 1] : items[0];
                if (target) window.setTimeout(() => target.focus(), 20);
            } else if (restore) {
                btn.focus();
            }
        };
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(menu.hidden);
        });
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setOpen(true, false, 'first');
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setOpen(true, false, 'last');
            }
        });
        menu.addEventListener('keydown', (e) => {
            const items = getMenuItems();
            if (!items.length) return;
            const idx = items.indexOf(document.activeElement);
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                items[(idx + 1 + items.length) % items.length].focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                items[(idx - 1 + items.length) % items.length].focus();
            } else if (e.key === 'Home') {
                e.preventDefault();
                items[0].focus();
            } else if (e.key === 'End') {
                e.preventDefault();
                items[items.length - 1].focus();
            } else if (e.key === 'Tab') {
                if (e.shiftKey) {
                    e.preventDefault();
                    setOpen(false, true);
                } else {
                    setOpen(false, false);
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                setOpen(false, true);
            }
        });
        document.addEventListener('click', (e) => {
            if (!menu.hidden && !wrap.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.hidden) setOpen(false, true);
        });
    }

    // Normalize target="_blank" on mobile/PWA/Android so links stay inside the active window
    const isMobileOrAppNow = () =>
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true ||
        window.matchMedia('(max-width: 860px)').matches ||
        /ChinmayOSAndroid/i.test(navigator.userAgent);
    const stripBlank = (root = document) => {
        if (!isMobileOrAppNow() || !root.querySelectorAll) return;
        root.querySelectorAll('a[target="_blank"]').forEach((a) => {
            a.removeAttribute('target');
            if (!a.getAttribute('rel')) a.setAttribute('rel', 'noopener noreferrer');
        });
    };
    stripBlank(document);
    if ('MutationObserver' in window && document.body) {
        new MutationObserver((records) => {
            if (!isMobileOrAppNow()) return;
            for (const rec of records) {
                for (const n of rec.addedNodes) {
                    if (n.nodeType !== 1) continue;
                    if (n.tagName === 'A' && n.getAttribute('target') === '_blank') {
                        n.removeAttribute('target');
                        if (!n.getAttribute('rel')) n.setAttribute('rel', 'noopener noreferrer');
                    } else {
                        stripBlank(n);
                    }
                }
            }
        }).observe(document.body, { childList: true, subtree: true });
    }
    document.addEventListener('click', (e) => {
        if (!isMobileOrAppNow()) return;
        const a = e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null;
        if (a) a.removeAttribute('target');
    }, true);

    const isStandaloneApp = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandaloneApp && !document.getElementById('eco-dock')) {
        document.body.classList.add('has-eco-dock');
        const dock = document.createElement('nav');
        dock.id = 'eco-dock';
        dock.className = 'eco-dock';
        dock.setAttribute('aria-label', 'Ecosystem navigation');
        [
            { label: 'App', href: 'https://app.chinmaydhok.com/', icon: 'grid', active: false, ext: true },
            { label: 'Portfolio', href: '/', icon: 'globe', active: true, ext: false },
            { label: 'Hub', href: 'https://hub.chinmaydhok.com/', icon: 'cloud', active: false, ext: true },
            { label: 'Learning', href: 'https://learning.chinmaydhok.com/', icon: 'school', active: false, ext: true },
            { label: 'Status', href: 'https://status.chinmaydhok.com/', icon: 'pulse', active: false, ext: true }
        ].forEach((it) => {
            const a = document.createElement('a');
            a.className = `eco-dock-item${it.active ? ' is-active' : ''}`;
            a.href = it.href;
            if (it.active) a.setAttribute('aria-current', 'page');
            if (it.ext) {
                a.rel = 'noopener noreferrer';
                const inApp = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true || window.matchMedia('(max-width: 860px)').matches;
                if (!inApp) a.target = '_blank';
            }
            const lbl = document.createElement('span');
            lbl.textContent = it.label;
            a.append(makeEcoIcon(it.icon, 18), lbl);
            dock.appendChild(a);
        });
        document.body.appendChild(dock);
    }
})();
