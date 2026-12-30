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

    // 7. First-Party Analytics Beacon (excludes /analytics dashboard itself)
    if (/^(www\.)?chinmaydhok\.com$/.test(window.location.hostname) && !/^\/analytics(\.html)?$/.test(window.location.pathname)) {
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
})();
