/* ==========================================================================
   Chinmay Dhok — Flagship Security Portfolio Interactive Engine
   Zero frameworks · 60fps rAF · Safe DOM APIs · Full prefers-reduced-motion
   ========================================================================== */

(() => {
    'use strict';

    document.documentElement.classList.add('js-ready');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    // ----------------------------------------------------------------------
    // 1. Standalone PWA Splash Screen
    // ----------------------------------------------------------------------
    window.addEventListener('load', () => {
        const splash = document.getElementById('pwa-splash');
        if (!splash) return;
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
        if (!isStandalone) {
            splash.remove();
            return;
        }
        window.setTimeout(() => {
            splash.classList.add('hidden');
            window.setTimeout(() => splash.remove(), 650);
        }, prefersReducedMotion ? 100 : 1800);
    });

    // ----------------------------------------------------------------------
    // 2. Theme Toggle (Dark Default + Persisted Light Mode)
    // ----------------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');
    const metaThemeColor = document.getElementById('meta-theme-color');

    const applyTheme = (theme) => {
        const valid = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', valid);
        document.body.setAttribute('data-theme', valid);
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', valid === 'dark' ? '#0a0b0d' : '#ffffff');
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', valid === 'light' ? 'true' : 'false');
            themeToggle.setAttribute('aria-label', valid === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        }
    };

    const storedTheme = (() => {
        try { return localStorage.getItem('theme'); } catch { return null; }
    })();
    applyTheme(storedTheme === 'light' ? 'light' : 'dark');

    const toggleTheme = () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('theme', next); } catch { /* ignore */ }
    };

    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

    // ----------------------------------------------------------------------
    // 3. Zero-Thrash Scroll Engine (60Hz / 120Hz Butter-Smooth)
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const timeline = document.getElementById('timeline');
    const timelineFill = document.getElementById('timeline-fill');
    let scrollTicking = false;
    let isActivelyScrolling = false;
    let scrollIdleTimer = null;
    let docScrollMax = 0;
    let timelineTop = 0;
    let timelineHeight = 0;
    let cachedVh = window.innerHeight || 900;
    let resumeCanvasFn = null;

    const measureLayout = () => {
        const sy = window.scrollY || 0;
        cachedVh = window.innerHeight || 900;
        docScrollMax = Math.max(0, document.documentElement.scrollHeight - cachedVh);
        if (timeline) {
            const rect = timeline.getBoundingClientRect();
            timelineTop = rect.top + sy;
            timelineHeight = rect.height;
        }
    };

    const updateOnScroll = () => {
        const sy = window.scrollY || 0;
        if (navbar) navbar.classList.toggle('scrolled', sy > 18);

        if (scrollProgress) {
            const ratio = docScrollMax > 0 ? Math.min(Math.max(sy / docScrollMax, 0), 1) : 0;
            scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        if (timeline && timelineFill && timelineHeight > 0) {
            const progress = Math.min(Math.max((sy + cachedVh * 0.72 - timelineTop) / timelineHeight, 0), 1);
            timelineFill.style.transform = `scaleY(${progress.toFixed(4)})`;
        }

        scrollTicking = false;
    };

    let measureRaf = null;
    const scheduleMeasure = () => {
        if (measureRaf) return;
        measureRaf = window.requestAnimationFrame(() => {
            measureLayout();
            updateOnScroll();
            measureRaf = null;
        });
    };

    window.addEventListener('scroll', () => {
        if (!isActivelyScrolling) {
            isActivelyScrolling = true;
            document.documentElement.classList.add('is-scrolling');
        }
        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = window.setTimeout(() => {
            isActivelyScrolling = false;
            document.documentElement.classList.remove('is-scrolling');
            if (resumeCanvasFn) resumeCanvasFn();
        }, 150);

        if (!scrollTicking) {
            window.requestAnimationFrame(updateOnScroll);
            scrollTicking = true;
        }
    }, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('load', scheduleMeasure, { passive: true });
    document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', scheduleMeasure));
    if ('ResizeObserver' in window) {
        new ResizeObserver(scheduleMeasure).observe(document.body);
    }
    measureLayout();
    updateOnScroll();

    // Smooth anchor clicks via JS (leaves native 120Hz wheel/trackpad scrolling untouched)
    document.addEventListener('click', (e) => {
        const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        const hash = a.getAttribute('href');
        if (!hash || hash.length <= 1) return;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        try { window.history.pushState(null, '', hash); } catch {}
    });

    // ----------------------------------------------------------------------
    // 4. Clipped Mobile Drawer Portal (Zero Overflow + Full A11y)
    // ----------------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const drawerPortal = document.getElementById('drawer-portal');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navOverlay = document.getElementById('nav-overlay');
    const desktopMedia = window.matchMedia('(min-width: 861px)');

    const setMobileNav = (open) => {
        if (!drawerPortal || !mobileDrawer || !mobileMenuBtn) return;
        const shouldOpen = Boolean(open && !desktopMedia.matches);
        drawerPortal.classList.toggle('active', shouldOpen);
        drawerPortal.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
        mobileDrawer.inert = !shouldOpen;
        document.body.style.overflow = shouldOpen ? 'hidden' : '';
        mobileMenuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        mobileMenuBtn.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
        if (shouldOpen && drawerCloseBtn) {
            window.setTimeout(() => drawerCloseBtn.focus(), 60);
        }
    };

    setMobileNav(false);
    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => setMobileNav(!drawerPortal.classList.contains('active')));
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', () => { setMobileNav(false); mobileMenuBtn?.focus(); });
    if (navOverlay) navOverlay.addEventListener('click', () => setMobileNav(false));
    if (mobileDrawer) {
        mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMobileNav(false)));
    }
    desktopMedia.addEventListener('change', () => setMobileNav(false));

    // ----------------------------------------------------------------------
    // 5. Active Nav Indicator & Scroll Reveal
    // ----------------------------------------------------------------------
    const navItems = document.querySelectorAll('.nav-desktop a.nav-item');
    const trackedSections = document.querySelectorAll('section[id]');

    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                navItems.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${id}`));
            });
        }, { threshold: 0.22, rootMargin: '-80px 0px -55% 0px' });
        trackedSections.forEach((sec) => navObserver.observe(sec));

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.02, rootMargin: '0px 0px -8px 0px' });

        const initialVh = window.innerHeight || 900;
        document.querySelectorAll('.reveal').forEach((el) => {
            if (prefersReducedMotion || el.getBoundingClientRect().top < initialVh * 0.96) {
                el.classList.add('visible');
            } else {
                revealObserver.observe(el);
            }
        });
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }

    // ----------------------------------------------------------------------
    // 6. Lightweight Constellation Canvas (Pauses During Scroll · 30fps Cap)
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('security-field');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
            let width = 0;
            let height = 0;
            let dpr = 1;
            let animId = null;
            let lastDraw = 0;
            const mouse = { x: -9999, y: -9999 };
            const nodes = [];

            const initCanvas = () => {
                dpr = Math.min(window.devicePixelRatio || 1, 1.5);
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = Math.floor(width * dpr);
                canvas.height = Math.floor(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                const targetCount = width < 768 ? 16 : 26;
                nodes.length = 0;
                const colors = ['#60a5fa', '#34d399', '#a78bfa', '#f472b6', '#fbbf24'];
                for (let i = 0; i < targetCount; i += 1) {
                    nodes.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.24,
                        vy: (Math.random() - 0.5) * 0.24,
                        r: 1.2 + Math.random() * 1.2,
                        c: colors[i % colors.length]
                    });
                }
            };

            const draw = (now = 0) => {
                if (isActivelyScrolling || document.hidden) {
                    animId = null;
                    return;
                }
                if (now - lastDraw < 32) {
                    animId = window.requestAnimationFrame(draw);
                    return;
                }
                lastDraw = now;
                ctx.clearRect(0, 0, width, height);
                const maxDist = width < 768 ? 115 : 155;
                const maxDistSq = maxDist * maxDist;

                for (let i = 0; i < nodes.length; i += 1) {
                    const a = nodes[i];
                    a.x += a.vx;
                    a.y += a.vy;
                    if (a.x < 0 || a.x > width) a.vx *= -1;
                    if (a.y < 0 || a.y > height) a.vy *= -1;
                }

                // Single batched stroke pass for node-to-node links
                ctx.beginPath();
                for (let i = 0; i < nodes.length; i += 1) {
                    const a = nodes[i];
                    for (let j = i + 1; j < nodes.length; j += 1) {
                        const b = nodes[j];
                        const dx = a.x - b.x;
                        const dy = a.y - b.y;
                        if (dx * dx + dy * dy < maxDistSq) {
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(b.x, b.y);
                        }
                    }
                }
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
                ctx.lineWidth = 0.8;
                ctx.stroke();

                // Soft cursor links (batched)
                if (!isCoarsePointer && mouse.x > -1000) {
                    ctx.beginPath();
                    for (let i = 0; i < nodes.length; i += 1) {
                        const a = nodes[i];
                        const dxm = mouse.x - a.x;
                        const dym = mouse.y - a.y;
                        if (dxm * dxm + dym * dym < 28900) {
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(mouse.x, mouse.y);
                        }
                    }
                    ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
                    ctx.lineWidth = 0.85;
                    ctx.stroke();
                }

                ctx.globalAlpha = 0.55;
                for (let i = 0; i < nodes.length; i += 1) {
                    const a = nodes[i];
                    ctx.beginPath();
                    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                    ctx.fillStyle = a.c;
                    ctx.fill();
                }
                ctx.globalAlpha = 1;

                animId = window.requestAnimationFrame(draw);
            };

            resumeCanvasFn = () => {
                if (!animId && !document.hidden && !isActivelyScrolling) {
                    animId = window.requestAnimationFrame(draw);
                }
            };

            initCanvas();
            animId = window.requestAnimationFrame(draw);

            let resizeTimer = null;
            window.addEventListener('resize', () => {
                window.clearTimeout(resizeTimer);
                resizeTimer = window.setTimeout(() => {
                    initCanvas();
                    resumeCanvasFn();
                }, 180);
            }, { passive: true });

            if (!isCoarsePointer) {
                window.addEventListener('pointermove', (e) => {
                    if (isActivelyScrolling) return;
                    mouse.x = e.clientX;
                    mouse.y = e.clientY;
                }, { passive: true });
                window.addEventListener('pointerleave', () => {
                    mouse.x = -9999;
                    mouse.y = -9999;
                });
            }

            document.addEventListener('visibilitychange', () => {
                if (document.hidden && animId) {
                    window.cancelAnimationFrame(animId);
                    animId = null;
                } else if (!document.hidden && !animId && !isActivelyScrolling) {
                    animId = window.requestAnimationFrame(draw);
                }
            });
        }
    }

    // ----------------------------------------------------------------------
    // 7. Cursor-Tracked Spotlight Hairline Border Glow (Gated on Scroll)
    // ----------------------------------------------------------------------
    if (!isCoarsePointer) {
        document.querySelectorAll('.spotlight').forEach((el) => {
            let rafId = null;
            let lastEvent = null;
            const render = () => {
                if (!lastEvent || isActivelyScrolling) { rafId = null; return; }
                const rect = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${(lastEvent.clientX - rect.left).toFixed(1)}px`);
                el.style.setProperty('--my', `${(lastEvent.clientY - rect.top).toFixed(1)}px`);
                rafId = null;
            };
            el.addEventListener('pointermove', (e) => {
                if (isActivelyScrolling) return;
                lastEvent = e;
                if (!rafId) rafId = window.requestAnimationFrame(render);
            }, { passive: true });
        });
    }

    // ----------------------------------------------------------------------
    // 8. Magnetic Hero CTA Buttons (Desktop Only · Gated on Scroll)
    // ----------------------------------------------------------------------
    if (!prefersReducedMotion && !isCoarsePointer) {
        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('pointermove', (e) => {
                if (isActivelyScrolling) return;
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
                btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
            });
            btn.addEventListener('pointerleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ----------------------------------------------------------------------
    // 9. Interactive 4-Pillar Security Architecture Radar Console
    // ----------------------------------------------------------------------
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const makeSvg = (viewBox, size, shapes) => {
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', viewBox);
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('aria-hidden', 'true');
        svg.classList.add('brand-svg');
        shapes.forEach(([tag, attrs]) => {
            const el = document.createElementNS(SVG_NS, tag);
            Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
            svg.appendChild(el);
        });
        return svg;
    };

    const chipIcons = {
        terraform: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: '#8B5CF6', d: 'M3 4.5 9.2 8v7L3 11.5v-7Z' }],
            ['path', { fill: '#A78BFA', d: 'M9.9 8.4 16 12v7l-6.1-3.5v-7Z' }],
            ['path', { fill: '#7C3AED', d: 'M16.7 8.4 22.8 5v7l-6.1 3.5v-7Z' }],
            ['path', { fill: '#6D28D9', d: 'M9.9 16.3 16 19.8v3.7l-6.1-3.5v-3.7Z' }]
        ]),
        zerotrust: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: '#8ab4f8', d: 'M12 2 4 5.5v5.8c0 5 3.4 9.6 8 10.7 4.6-1.1 8-5.7 8-10.7V5.5L12 2Z' }],
            ['path', { fill: 'none', stroke: '#0a0b0d', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'm8.8 12.2 2.2 2.3 4.4-4.7' }]
        ]),
        tailscale: () => makeSvg('0 0 24 24', 14, [
            ['circle', { cx: 6, cy: 6, r: 2, fill: '#64748B' }],
            ['circle', { cx: 12, cy: 6, r: 2, fill: '#64748B' }],
            ['circle', { cx: 18, cy: 6, r: 2, fill: '#64748B' }],
            ['circle', { cx: 6, cy: 12, r: 2, fill: 'currentColor' }],
            ['circle', { cx: 12, cy: 12, r: 2, fill: 'currentColor' }],
            ['circle', { cx: 18, cy: 12, r: 2, fill: 'currentColor' }],
            ['circle', { cx: 6, cy: 18, r: 2, fill: '#64748B' }],
            ['circle', { cx: 12, cy: 18, r: 2, fill: 'currentColor' }],
            ['circle', { cx: 18, cy: 18, r: 2, fill: '#64748B' }]
        ]),
        burp: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: 'rgba(251,146,60,0.20)', stroke: '#FB923C', 'stroke-width': '1.8', 'stroke-linejoin': 'round', d: 'M12 2.5 4.5 6.8v10.4L12 21.5l7.5-4.3V6.8L12 2.5Z' }],
            ['path', { fill: '#FDBA74', d: 'M13 6.8 9.2 12h3.4l-.6 5.2 3.8-5.2h-3.4l.6-5.2Z' }]
        ]),
        owasp: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: 'rgba(242,139,130,0.20)', stroke: '#f28b82', 'stroke-width': '1.8', d: 'M12 2.5 4.5 5.8v5.5c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.8L12 2.5Z' }],
            ['circle', { cx: 12, cy: 11.5, r: 2.4, fill: '#f28b82' }]
        ]),
        cvss: () => makeSvg('0 0 16 16', 14, [
            ['path', { fill: 'none', stroke: '#f28b82', 'stroke-width': '1.5', d: 'M2 12 6 8l3 2.5L14 4' }],
            ['circle', { cx: 14, cy: 4, r: 1.5, fill: '#f28b82' }]
        ]),
        github: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: '#8ab4f8', d: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.6 4.9.4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z' }]
        ]),
        sca: () => makeSvg('0 0 16 16', 14, [
            ['path', { fill: 'none', stroke: '#81c995', 'stroke-width': '1.5', 'stroke-linecap': 'round', d: 'M5.4 4.5 2 8l3.4 3.5M10.6 4.5 14 8l-3.4 3.5M9.1 3.2 6.9 12.8' }]
        ]),
        cicd: () => makeSvg('0 0 16 16', 14, [
            ['circle', { cx: 4, cy: 8, r: 2.2, fill: '#81c995' }],
            ['circle', { cx: 12, cy: 8, r: 2.2, fill: '#8ab4f8' }],
            ['path', { fill: 'none', stroke: '#81c995', 'stroke-width': '1.5', d: 'M6.2 8h3.6' }]
        ]),
        iso: () => makeSvg('0 0 24 24', 14, [
            ['circle', { cx: 12, cy: 12, r: 9.2, fill: 'none', stroke: '#fdd663', 'stroke-width': '1.9' }],
            ['path', { fill: 'none', stroke: '#fdd663', 'stroke-width': '1.9', d: 'm8.5 12.2 2.5 2.5 4.8-5.2' }]
        ]),
        soc2: () => makeSvg('0 0 24 24', 14, [
            ['path', { fill: '#81c995', d: 'M12 2 4 5.5v5.8c0 5 3.4 9.6 8 10.7 4.6-1.1 8-5.7 8-10.7V5.5L12 2Z' }],
            ['path', { fill: 'none', stroke: '#0a0b0d', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'm8.8 12.2 2.2 2.3 4.4-4.7' }]
        ]),
        tprm: () => makeSvg('0 0 16 16', 14, [
            ['rect', { x: 2.5, y: 2, width: 11, height: 12, rx: 2, fill: 'none', stroke: '#fdd663', 'stroke-width': '1.4' }],
            ['path', { fill: 'none', stroke: '#fdd663', 'stroke-width': '1.3', 'stroke-linecap': 'round', d: 'M5.5 6h5M5.5 9h5M5.5 11.8h3' }]
        ]),
        gemini: () => makeSvg('0 0 16 16', 14, [
            ['path', { fill: '#c58af9', d: 'M8 1.2c.5 3.7 3.1 6.3 6.8 6.8-3.7.5-6.3 3.1-6.8 6.8-.5-3.7-3.1-6.3-6.8-6.8 3.7-.5 6.3-3.1 6.8-6.8Z' }]
        ]),
        cloud: () => makeSvg('0 0 16 16', 16, [
            ['path', { fill: '#8ab4f8', d: 'M12.5 11.5H4.2a2.7 2.7 0 0 1-.4-5.4A3.8 3.8 0 0 1 11.1 5a3.3 3.3 0 0 1 1.4 6.5Z' }]
        ]),
        appsec: () => makeSvg('0 0 16 16', 16, [
            ['path', { fill: 'none', stroke: '#f28b82', 'stroke-width': '1.5', d: 'M8 1.5 2.5 3.8v4.1c0 3.4 2.3 6.5 5.5 7.4 3.2-.9 5.5-4 5.5-7.4V3.8L8 1.5Z' }],
            ['circle', { cx: 8, cy: 8.2, r: 2.1, fill: '#f28b82' }]
        ]),
        codesec: () => makeSvg('0 0 16 16', 16, [
            ['path', { fill: 'none', stroke: '#81c995', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M5.4 4.5 2 8l3.4 3.5M10.6 4.5 14 8l-3.4 3.5M9.1 3.2 6.9 12.8' }]
        ]),
        grc: () => makeSvg('0 0 16 16', 16, [
            ['path', { fill: 'none', stroke: '#fdd663', 'stroke-width': '1.4', d: 'M8 1.5 2.5 3.8v4.1c0 3.4 2.3 6.5 5.5 7.4 3.2-.9 5.5-4 5.5-7.4V3.8L8 1.5Z' }],
            ['path', { fill: 'none', stroke: '#fdd663', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'm5.6 8.2 1.7 1.7 3.3-3.4' }]
        ])
    };

    const orbitData = {
        cloud: {
            title: 'Cloud & Infrastructure',
            tag: 'GCP · Azure · AWS',
            color: 'var(--c-cloud)',
            icon: 'cloud',
            tabId: 'tab-cloud',
            desc: 'Short-lived Terraform IAM, OIDC keyless auth, locked storage & Zero-Trust mesh.',
            chips: [['Terraform IaC', 'terraform'], ['Zero Trust', 'zerotrust'], ['Tailscale', 'tailscale']]
        },
        appsec: {
            title: 'App & Product Security',
            tag: 'Web · Mobile · API',
            color: 'var(--c-app)',
            icon: 'appsec',
            tabId: 'tab-app',
            desc: 'Real-world VAPT, exploit-grounded CVSS triage & DMARC p=reject brand defense.',
            chips: [['Burp Suite', 'burp'], ['OWASP', 'owasp'], ['CVSS Triage', 'cvss']]
        },
        codesec: {
            title: 'Code & Supply Chain',
            tag: 'Org-Wide Audits',
            color: 'var(--c-code)',
            icon: 'codesec',
            tabId: 'tab-code',
            desc: 'Org-wide repo audits (0 active IOCs), pinned dependencies & CI/CD merge gates.',
            chips: [['GitHub Actions', 'github'], ['SCA Pinning', 'sca'], ['CI/CD Gates', 'cicd']]
        },
        grc: {
            title: 'GRC, Privacy & Trust',
            tag: 'ISO · SOC 2 · DPDPA',
            color: 'var(--c-grc)',
            icon: 'grc',
            tabId: 'tab-grc',
            desc: 'Clean ISO 27001 & SOC 2 Type II audits, global privacy & live DR drills.',
            chips: [['ISO 27001', 'iso'], ['SOC 2 Type II', 'soc2'], ['TPRM / DPIA', 'tprm']]
        },
        aisec: {
            title: 'AI & Identity Governance',
            tag: 'Gemini · Entra · Workspace',
            color: 'var(--c-ai)',
            icon: 'gemini',
            tabId: 'tab-cloud',
            desc: 'Org-wide AI/CLI access guardrails, Entra ID/Workspace governance & RAG automation.',
            chips: [['AI Governance', 'gemini'], ['Auto-Triage', 'cvss'], ['DevFlowBot', 'github']]
        }
    };

    const orbitKeys = Object.keys(orbitData);
    const orbitNodes = document.querySelectorAll('.orbit-node');
    const orbitSpokes = document.querySelectorAll('.orbit-spoke');
    const orbitPackets = document.querySelectorAll('.orbit-packet');
    const orbitPillBtns = document.querySelectorAll('.orbit-pill-btn');
    const orbitReadout = document.getElementById('orbit-readout');
    const orbitConsole = document.getElementById('orbit-console');
    const readoutBadge = document.getElementById('orbit-readout-badge');
    const readoutTitle = document.getElementById('orbit-readout-title');
    const readoutTag = document.getElementById('orbit-readout-tag');
    const readoutDesc = document.getElementById('orbit-readout-desc');
    const readoutChips = document.getElementById('orbit-readout-chips');
    const orbitInspectBtn = document.getElementById('orbit-inspect-btn');

    let orbitAutoStopped = false;
    let orbitHovered = false;
    let orbitActiveKey = 'cloud';

    const activateOrbitNode = (key, userInitiated = false) => {
        const info = orbitData[key];
        if (!info) return;
        orbitActiveKey = key;
        if (userInitiated) orbitAutoStopped = true;

        orbitNodes.forEach((node) => {
            const active = node.dataset.node === key;
            node.classList.toggle('is-active', active);
            node.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        orbitSpokes.forEach((spoke) => spoke.classList.toggle('is-active', spoke.dataset.spoke === key));
        orbitPackets.forEach((pkt) => pkt.classList.toggle('is-active', pkt.dataset.packet === key));
        orbitPillBtns.forEach((btn) => {
            const active = btn.dataset.orbitBtn === key;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (orbitConsole) orbitConsole.style.setProperty('--active-pillar', info.color);
        if (orbitReadout) orbitReadout.style.setProperty('--active-pillar', info.color);
        if (orbitInspectBtn) orbitInspectBtn.dataset.targetPillar = info.tabId;
        if (readoutBadge && chipIcons[info.icon]) {
            readoutBadge.replaceChildren(chipIcons[info.icon]());
        }
        if (readoutTitle) readoutTitle.textContent = info.title;
        if (readoutTag) readoutTag.textContent = info.tag;
        if (readoutDesc) readoutDesc.textContent = info.desc;
        if (readoutChips) {
            const nodesToMount = info.chips.map(([label, iconKey]) => {
                const span = document.createElement('span');
                span.className = 'orbit-chip';
                if (chipIcons[iconKey]) span.appendChild(chipIcons[iconKey]());
                const text = document.createElement('span');
                text.textContent = label;
                span.appendChild(text);
                return span;
            });
            readoutChips.replaceChildren(...nodesToMount);
        }
    };

    orbitNodes.forEach((node) => {
        const key = node.dataset.node;
        node.addEventListener('click', () => activateOrbitNode(key, true));
        node.addEventListener('mouseenter', () => activateOrbitNode(key, false));
        node.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateOrbitNode(key, true);
            }
        });
    });
    orbitPillBtns.forEach((btn) => btn.addEventListener('click', () => activateOrbitNode(btn.dataset.orbitBtn, true)));

    if (orbitInspectBtn) {
        orbitInspectBtn.addEventListener('click', () => {
            const tabId = orbitInspectBtn.dataset.targetPillar || 'tab-cloud';
            const targetTab = document.getElementById(tabId);
            const section = document.getElementById('capabilities');
            if (section) section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            if (targetTab) window.setTimeout(() => selectTab(targetTab), 180);
        });
    }

    if (orbitConsole && !prefersReducedMotion) {
        orbitConsole.addEventListener('mouseenter', () => { orbitHovered = true; });
        orbitConsole.addEventListener('mouseleave', () => { orbitHovered = false; });
        orbitConsole.addEventListener('focusin', () => { orbitHovered = true; });
        orbitConsole.addEventListener('focusout', () => { orbitHovered = false; });
        window.setInterval(() => {
            if (orbitAutoStopped || orbitHovered || document.hidden) return;
            const nextIdx = (orbitKeys.indexOf(orbitActiveKey) + 1) % orbitKeys.length;
            activateOrbitNode(orbitKeys[nextIdx], false);
        }, 4200);
    }

    // Gentle 3D gyroscopic tilt on radar console (desktop only · gated on scroll)
    if (orbitConsole && !prefersReducedMotion && !isCoarsePointer) {
        let tiltRaf = null;
        let tiltEvent = null;
        const applyTilt = () => {
            if (!tiltEvent || isActivelyScrolling) { tiltRaf = null; return; }
            const rect = orbitConsole.getBoundingClientRect();
            const px = (tiltEvent.clientX - rect.left) / rect.width - 0.5;
            const py = (tiltEvent.clientY - rect.top) / rect.height - 0.5;
            orbitConsole.style.transform = `perspective(1000px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 6.5).toFixed(2)}deg)`;
            tiltRaf = null;
        };
        orbitConsole.addEventListener('pointermove', (e) => {
            if (isActivelyScrolling) return;
            tiltEvent = e;
            if (!tiltRaf) tiltRaf = window.requestAnimationFrame(applyTilt);
        }, { passive: true });
        orbitConsole.addEventListener('pointerleave', () => {
            tiltEvent = null;
            if (tiltRaf) { window.cancelAnimationFrame(tiltRaf); tiltRaf = null; }
            orbitConsole.style.transform = '';
        });
    }

    // ----------------------------------------------------------------------
    // 10. Animated Metric Count-Ups
    // ----------------------------------------------------------------------
    const counters = document.querySelectorAll('[data-count-to]');
    const animateCounter = (el) => {
        const target = Number(el.dataset.countTo);
        if (!Number.isFinite(target)) return;
        if (prefersReducedMotion) {
            el.textContent = target.toLocaleString();
            return;
        }
        const duration = 1150;
        const start = performance.now();
        const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = Math.round(eased * target).toLocaleString();
            if (p < 1) window.requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
        };
        window.requestAnimationFrame(step);
    };

    if (counters.length) {
        if ('IntersectionObserver' in window && !prefersReducedMotion) {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                });
            }, { threshold: 0.35 });
            counters.forEach((c) => counterObserver.observe(c));
        } else {
            counters.forEach(animateCounter);
        }
    }

    // ----------------------------------------------------------------------
    // 11. Sliding 4-Pillar Capability Tabs + Hero Jump Badges
    // ----------------------------------------------------------------------
    const tablist = document.querySelector('.tablist');
    const tabSlider = document.getElementById('tab-slider');
    const tabs = Array.from(document.querySelectorAll('.tab-btn'));
    const panels = Array.from(document.querySelectorAll('.tabpanel'));

    const positionSlider = (activeTab) => {
        if (!tabSlider || !activeTab || !tablist) return;
        const listRect = tablist.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        const left = tabRect.left - listRect.left + tablist.scrollLeft;
        tabSlider.style.width = `${tabRect.width}px`;
        tabSlider.style.transform = `translate3d(${left}px, 0, 0)`;
    };

    const selectTab = (tab, moveFocus = false) => {
        const targetId = tab.getAttribute('aria-controls');
        tabs.forEach((t) => {
            const selected = t === tab;
            t.setAttribute('aria-selected', selected ? 'true' : 'false');
            t.setAttribute('tabindex', selected ? '0' : '-1');
        });
        panels.forEach((panel) => { panel.hidden = panel.id !== targetId; });
        positionSlider(tab);
        if (moveFocus) tab.focus();
    };

    if (tabs.length) {
        const initialTab = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
        positionSlider(initialTab);
        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => selectTab(tab));
            tab.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(tabs[(index + 1) % tabs.length], true); }
                else if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(index - 1 + tabs.length) % tabs.length], true); }
                else if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0], true); }
                else if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
            });
        });
        window.addEventListener('resize', () => {
            const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
            if (current) positionSlider(current);
        }, { passive: true });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
                if (current) positionSlider(current);
            });
        }
    }

    // Hero pillar badges scroll smoothly and activate the matching tab
    document.querySelectorAll('[data-jump-pillar]').forEach((badge) => {
        badge.addEventListener('click', () => {
            const key = badge.dataset.jumpPillar;
            const targetTab = document.getElementById(`tab-${key}`);
            const section = document.getElementById('capabilities');
            if (section) section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            if (targetTab) {
                window.setTimeout(() => selectTab(targetTab), 180);
            }
        });
    });

    // ----------------------------------------------------------------------
    // 12. Filterable 2-Column Click-to-Expand Projects Directory (5 + 5)
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    const projectsSplitDir = document.getElementById('projects-split-dir');
    const liveAppsCol = document.getElementById('live-apps-col');
    const liveAppsSubcount = document.getElementById('live-apps-subcount');
    const toolkitsDirectory = document.getElementById('toolkits-directory');
    const toolkitsSubcount = document.getElementById('toolkits-subcount');
    const projectsCount = document.getElementById('projects-count');

    const updateProjectCount = (visible) => {
        if (projectsCount) projectsCount.textContent = `${visible} of ${projectItems.length} builds`;
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
            });

            let visible = 0;
            let visibleLive = 0;
            let visibleToolkits = 0;
            projectItems.forEach((item) => {
                const cats = (item.dataset.categories || '').split(/\s+/);
                const matches = filter === 'all' || cats.includes(filter);
                item.classList.toggle('is-hidden', !matches);
                item.classList.remove('is-entering');
                if (matches) {
                    if (!prefersReducedMotion) {
                        item.style.animationDelay = `${visible * 24}ms`;
                        void item.offsetWidth;
                        item.classList.add('is-entering');
                    }
                    visible += 1;
                    if (liveAppsCol && liveAppsCol.contains(item)) visibleLive += 1;
                    if (toolkitsDirectory && toolkitsDirectory.contains(item)) visibleToolkits += 1;
                }
            });
            if (liveAppsCol) liveAppsCol.hidden = visibleLive === 0;
            if (toolkitsDirectory) toolkitsDirectory.hidden = visibleToolkits === 0;
            if (liveAppsSubcount) liveAppsSubcount.textContent = String(visibleLive);
            if (toolkitsSubcount) toolkitsSubcount.textContent = String(visibleToolkits);
            if (projectsSplitDir) {
                const shownCols = (visibleLive > 0 ? 1 : 0) + (visibleToolkits > 0 ? 1 : 0);
                projectsSplitDir.classList.toggle('is-single-col', shownCols === 1);
            }
            updateProjectCount(visible);
            scheduleMeasure();
        });
    });
    updateProjectCount(projectItems.length);

    // Toolkit Accordion + Expand/Collapse All (scoped to right column)
    const toolkitItems = Array.from(document.querySelectorAll('.toolkit-item'));
    const rightToolkitItems = toolkitsDirectory ? Array.from(toolkitsDirectory.querySelectorAll('.toolkit-item')) : toolkitItems;
    const toggleAllBtn = document.getElementById('toolkits-toggle-all');
    const toggleAllLabel = document.getElementById('toolkits-toggle-label');
    const toggleAllIcon = document.getElementById('toolkits-toggle-icon');

    const syncToggleAllState = () => {
        if (!toggleAllBtn) return;
        const visibleRows = rightToolkitItems.filter((el) => !el.classList.contains('is-hidden'));
        const allOpen = visibleRows.length > 0 && visibleRows.every((el) => el.classList.contains('open'));
        toggleAllBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
        if (toggleAllLabel) toggleAllLabel.textContent = allOpen ? 'Collapse all' : 'Expand all';
        if (toggleAllIcon) toggleAllIcon.textContent = allOpen ? 'unfold_less' : 'unfold_more';
    };

    toolkitItems.forEach((item) => {
        const trigger = item.querySelector('.toolkit-trigger');
        const panel = item.querySelector('.toolkit-panel');
        if (!trigger) return;
        if (panel) panel.inert = !item.classList.contains('open');
        trigger.addEventListener('click', () => {
            const willOpen = !item.classList.contains('open');
            item.classList.toggle('open', willOpen);
            trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            if (panel) panel.inert = !willOpen;
            syncToggleAllState();
            scheduleMeasure();
        });
    });

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener('click', () => {
            const visibleRows = rightToolkitItems.filter((el) => !el.classList.contains('is-hidden'));
            const shouldOpen = !visibleRows.every((el) => el.classList.contains('open'));
            visibleRows.forEach((item) => {
                item.classList.toggle('open', shouldOpen);
                item.querySelector('.toolkit-trigger')?.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
                const panel = item.querySelector('.toolkit-panel');
                if (panel) panel.inert = !shouldOpen;
            });
            syncToggleAllState();
            scheduleMeasure();
        });
    }

    // Project cards rely on smooth CSS :hover translateY(-3px) instead of mid-scroll JS 3D tilt

    // ----------------------------------------------------------------------
    // 13. Certifications Accordion + Interactive Donut Domain Navigation
    // ----------------------------------------------------------------------
    const certItems = Array.from(document.querySelectorAll('.cert-item'));
    const certsList = document.querySelector('.certs-list');
    const donutSvg = document.getElementById('certs-donut-svg');
    const donutSegs = Array.from(document.querySelectorAll('.certs-donut-seg'));
    const legendBtns = Array.from(document.querySelectorAll('.certs-legend-btn'));
    const donutResetBtn = document.getElementById('certs-donut-reset');
    const donutCountEl = document.getElementById('certs-donut-count');
    const donutLabelEl = document.getElementById('certs-donut-label');
    const filterBarEl = document.getElementById('certs-filter-bar');
    const filterStatusEl = document.getElementById('certs-filter-status');
    const filterClearBtn = document.getElementById('certs-filter-clear');
    const certsMoreToggle = document.getElementById('certs-more-toggle');
    const certsMoreLabel = document.getElementById('certs-more-label');
    const certsMoreIcon = document.getElementById('certs-more-icon');
    let certsExpandedAll = false;

    const DOMAIN_META = {
        cloud:    { label: 'Cloud & Network', short: 'Cloud & Net', color: '#4285f4' },
        identity: { label: 'Identity & Zero-Trust', short: 'Identity', color: '#ea4335' },
        secops:   { label: 'SecOps & Threat Hunting', short: 'SecOps', color: '#fbbc04' },
        grc:      { label: 'GRC & Data Protection', short: 'GRC & Privacy', color: '#34a853' },
        ai:       { label: 'Agentic AI, ADK & Armor', short: 'Agentic AI', color: 'var(--text)' }
    };

    const closeAllCertItems = () => {
        certItems.forEach((other) => {
            other.classList.remove('open');
            other.querySelector('.cert-trigger')?.setAttribute('aria-expanded', 'false');
            const op = other.querySelector('.cert-panel');
            if (op) op.inert = true;
        });
    };

    const openCertItem = (targetItem) => {
        closeAllCertItems();
        if (!targetItem) return;
        targetItem.classList.add('open');
        targetItem.querySelector('.cert-trigger')?.setAttribute('aria-expanded', 'true');
        const panel = targetItem.querySelector('.cert-panel');
        if (panel) panel.inert = false;
    };

    certItems.forEach((item) => {
        const trigger = item.querySelector('.cert-trigger');
        const panel = item.querySelector('.cert-panel');
        if (!trigger) return;
        if (panel) panel.inert = !item.classList.contains('open');
        trigger.addEventListener('click', () => {
            const willOpen = !item.classList.contains('open');
            if (willOpen) openCertItem(item);
            else closeAllCertItems();
        });
    });

    let activeCertDomain = 'all';

    const setHoverDomain = (domain, active) => {
        donutSegs.forEach((seg) => {
            if (seg.dataset.certDomain === domain) seg.classList.toggle('is-hovered', active);
        });
        legendBtns.forEach((btn) => {
            if (btn.dataset.certDomain === domain) btn.classList.toggle('is-hovered', active);
        });
    };

    const applyCertDomainFilter = (domain, { scrollToList = false, allowToggle = true } = {}) => {
        const nextDomain = (allowToggle && domain === activeCertDomain) ? 'all' : domain;
        activeCertDomain = nextDomain;
        const isFiltered = nextDomain !== 'all' && Boolean(DOMAIN_META[nextDomain]);

        if (donutSvg) donutSvg.classList.toggle('has-filter', isFiltered);

        donutSegs.forEach((seg) => {
            const active = isFiltered && seg.dataset.certDomain === nextDomain;
            seg.classList.toggle('is-active', active);
            seg.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        legendBtns.forEach((btn) => {
            const active = isFiltered && btn.dataset.certDomain === nextDomain;
            btn.classList.toggle('is-active', active);
            btn.classList.toggle('is-dimmed', isFiltered && !active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        const matching = [];
        certItems.forEach((item) => {
            const domains = (item.dataset.certDomains || '').split(/\s+/).filter(Boolean);
            const isExtra = item.dataset.certExtra === 'true';
            const show = isFiltered ? domains.includes(nextDomain) : (!isExtra || certsExpandedAll);
            item.classList.toggle('is-filtered-out', !show);
            item.hidden = !show;
            if (show) matching.push(item);
        });

        if (certsMoreToggle) {
            certsMoreToggle.hidden = isFiltered;
            certsMoreToggle.setAttribute('aria-expanded', certsExpandedAll ? 'true' : 'false');
            if (certsMoreLabel) {
                certsMoreLabel.textContent = certsExpandedAll
                    ? 'Show fewer credentials (top 5)'
                    : 'Show all 10 credentials (+5 Microsoft Azure & SecOps certs)';
            }
            if (certsMoreIcon) certsMoreIcon.textContent = certsExpandedAll ? 'expand_less' : 'expand_more';
        }

        if (donutCountEl) donutCountEl.textContent = isFiltered ? String(matching.length) : '31';
        if (donutLabelEl) donutLabelEl.textContent = isFiltered ? DOMAIN_META[nextDomain].short : 'badges+certs';

        if (filterBarEl && filterStatusEl) {
            if (isFiltered) {
                const dot = document.createElement('span');
                dot.className = 'certs-filter-dot';
                dot.style.background = DOMAIN_META[nextDomain].color;
                dot.setAttribute('aria-hidden', 'true');
                const noun = matching.length === 1 ? 'credential' : 'credentials';
                const text = document.createTextNode(`Showing ${matching.length} ${noun} in ${DOMAIN_META[nextDomain].label}`);
                filterStatusEl.replaceChildren(dot, text);
                filterBarEl.hidden = false;
            } else {
                filterBarEl.hidden = true;
                filterStatusEl.replaceChildren();
            }
        }

        if (isFiltered) openCertItem(matching[0] || null);
        else closeAllCertItems();

        if (scrollToList && certsList && window.innerWidth <= 980) {
            certsList.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
    };

    donutSegs.forEach((seg) => {
        const domain = seg.dataset.certDomain;
        seg.addEventListener('click', () => applyCertDomainFilter(domain, { scrollToList: true }));
        seg.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                applyCertDomainFilter(domain, { scrollToList: true });
            }
        });
        seg.addEventListener('mouseenter', () => setHoverDomain(domain, true));
        seg.addEventListener('mouseleave', () => setHoverDomain(domain, false));
    });

    legendBtns.forEach((btn) => {
        const domain = btn.dataset.certDomain;
        btn.addEventListener('click', () => applyCertDomainFilter(domain, { scrollToList: true }));
        btn.addEventListener('mouseenter', () => setHoverDomain(domain, true));
        btn.addEventListener('mouseleave', () => setHoverDomain(domain, false));
    });

    if (donutResetBtn) {
        donutResetBtn.addEventListener('click', () => applyCertDomainFilter('all', { allowToggle: false }));
    }
    if (filterClearBtn) {
        filterClearBtn.addEventListener('click', () => applyCertDomainFilter('all', { allowToggle: false }));
    }
    if (certsMoreToggle) {
        certsMoreToggle.addEventListener('click', () => {
            certsExpandedAll = !certsExpandedAll;
            applyCertDomainFilter('all', { allowToggle: false });
            scheduleMeasure();
        });
    }

    // Wire buttons that launch Aegis SecBot directly on a specific tab
    document.querySelectorAll('[data-open-secbot]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.dispatchEvent(new CustomEvent('secbot:open', {
                detail: { tab: btn.dataset.openSecbot || 'ask' }
            }));
        });
    });

    // Agent Page-Control Bridge: lets Aegis v5.0 navigate sections, tabs & filters
    const pulseSection = (sec) => {
        if (!sec || prefersReducedMotion) return;
        sec.classList.remove('agent-focus-pulse');
        void sec.offsetWidth;
        sec.classList.add('agent-focus-pulse');
        window.setTimeout(() => sec.classList.remove('agent-focus-pulse'), 1400);
    };

    window.addEventListener('portfolio:agent-action', (e) => {
        const kind = e.detail?.kind;
        const target = e.detail?.target;
        if (!kind || !target) return;
        const behavior = prefersReducedMotion ? 'auto' : 'smooth';

        if (kind === 'section') {
            const sec = document.getElementById(target);
            if (sec) {
                sec.scrollIntoView({ behavior });
                pulseSection(sec);
            }
        } else if (kind === 'pillar') {
            const tab = document.getElementById(`tab-${target}`);
            const sec = document.getElementById('capabilities');
            if (tab) selectTab(tab);
            if (sec) {
                sec.scrollIntoView({ behavior });
                pulseSection(sec);
            }
        } else if (kind === 'cert') {
            applyCertDomainFilter(target, { scrollToList: false, allowToggle: false });
            const sec = document.getElementById('certifications');
            if (sec) {
                sec.scrollIntoView({ behavior });
                pulseSection(sec);
            }
        } else if (kind === 'project') {
            const btn = document.querySelector(`.filter-btn[data-filter="${target}"]`);
            if (btn) btn.click();
            const sec = document.getElementById('projects');
            if (sec) {
                sec.scrollIntoView({ behavior });
                pulseSection(sec);
            }
        }
    });

    // ----------------------------------------------------------------------
    // 14. Command Palette (⌘K / Ctrl+K Quick Jump)
    // ----------------------------------------------------------------------
    const cmdBackdrop = document.getElementById('cmd-backdrop');
    const cmdTrigger = document.getElementById('cmd-trigger');
    const cmdClose = document.getElementById('cmd-close');
    const cmdInput = document.getElementById('cmd-input');
    const cmdList = document.getElementById('cmd-list');

    const commands = [
        { label: 'One-Stop Super-App', cat: 'Ecosystem', icon: 'apps', run: () => window.open('https://app.chinmaydhok.com/', '_blank', 'noopener,noreferrer') },
        { label: 'Open Chinmay Hub (Google SSO)', cat: 'Ecosystem', icon: 'cloud', run: () => window.open('https://hub.chinmaydhok.com/', '_blank', 'noopener,noreferrer') },
        { label: 'Open Live Ecosystem Status', cat: 'Ecosystem', icon: 'monitoring', run: () => window.open('https://status.chinmaydhok.com/', '_blank', 'noopener,noreferrer') },
        { label: 'Go to Impact & Metrics', cat: 'Section', icon: 'insights', run: () => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Explore Cloud Security Pillar', cat: '4 Pillars', icon: 'cloud', run: () => { selectTab(document.getElementById('tab-cloud')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore AppSec / VAPT Pillar', cat: '4 Pillars', icon: 'bug_report', run: () => { selectTab(document.getElementById('tab-app')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore CodeSec & Supply Chain Pillar', cat: '4 Pillars', icon: 'code', run: () => { selectTab(document.getElementById('tab-code')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore GRC & Compliance Pillar', cat: '4 Pillars', icon: 'fact_check', run: () => { selectTab(document.getElementById('tab-grc')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'View Featured Projects', cat: 'Section', icon: 'deployed_code', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Launch CyberSkills Academy (113 hrs)', cat: 'Live App', icon: 'school', run: () => window.open('https://learning.chinmaydhok.com/', '_blank', 'noopener,noreferrer') },
        { label: 'Launch ISC2 9-Certification Study Studio', cat: 'Live App', icon: 'verified_user', run: () => window.open('https://learning.chinmaydhok.com/isc2/', '_blank', 'noopener,noreferrer') },
        { label: 'Launch Risk & Claims Medallion Platform', cat: 'Live App', icon: 'layers', run: () => window.open('https://learning.chinmaydhok.com/data-engineering/', '_blank', 'noopener,noreferrer') },
        { label: 'Take 90s Everyday Cyber Safety Check', cat: 'Community Tool', icon: 'shield_lock', run: () => { window.location.href = 'cyber-safety'; } },
        { label: 'Open Job Prep & Role Intelligence Studio', cat: 'Live App', icon: 'psychology', run: () => { window.location.href = 'job-prep'; } },
        { label: 'Open AI Strategy Playbook', cat: 'On-Site', icon: 'auto_awesome', run: () => { window.location.href = 'strategic-playbook'; } },
        { label: 'Open Gemini Tasks Library', cat: 'On-Site', icon: 'bolt', run: () => { window.location.href = 'gemini-spark'; } },
        { label: 'Career Timeline', cat: 'Section', icon: 'timeline', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Google Cloud, ISC2 & Microsoft Credentials (31)', cat: 'Section', icon: 'workspace_premium', run: () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Verify Google Cloud Cybersecurity Certificate', cat: 'Credential', icon: 'verified', run: () => window.open('https://www.skills.google/public_profiles/811247a3-b945-4442-bb47-a09a9c6648e4', '_blank', 'noopener,noreferrer') },
        { label: 'Open Internal VAPT AI Workflow', cat: 'GitHub', icon: 'bug_report', run: () => window.open('https://github.com/chinmay-dhok/vapt-ai-workflow', '_blank', 'noopener,noreferrer') },
        { label: 'Open Automated Compliance Auditor', cat: 'GitHub', icon: 'fact_check', run: () => window.open('https://github.com/chinmay-dhok/Automated-Compliance-Auditor', '_blank', 'noopener,noreferrer') },
        { label: 'Open Modern Resume (2026 PDF)', cat: 'Document', icon: 'description', run: () => window.open('Chinmay_Dhok_Resume_2026.pdf', '_blank', 'noopener,noreferrer') },
        { label: 'Toggle Light / Dark Theme', cat: 'Action', icon: 'contrast', run: toggleTheme },
        { label: 'Open GitHub Profile', cat: 'External', icon: 'terminal', run: () => window.open('https://github.com/chinmay-dhok', '_blank', 'noopener,noreferrer') },
        { label: 'Open LinkedIn Profile', cat: 'External', icon: 'person', run: () => window.open('https://linkedin.com/in/chinmaydhok', '_blank', 'noopener,noreferrer') }
    ];

    let filteredCommands = commands.slice();
    let selectedIndex = 0;

    const renderCommands = () => {
        if (!cmdList) return;
        if (!filteredCommands.length) {
            const empty = document.createElement('div');
            empty.className = 'cmd-empty';
            empty.textContent = 'No matching commands.';
            cmdList.replaceChildren(empty);
            return;
        }
        const nodes = filteredCommands.map((cmd, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cmd-item${idx === selectedIndex ? ' is-selected' : ''}`;
            btn.setAttribute('role', 'option');
            btn.setAttribute('aria-selected', idx === selectedIndex ? 'true' : 'false');

            const left = document.createElement('span');
            left.className = 'cmd-item-left';
            const icon = document.createElement('span');
            icon.className = 'material-symbols-rounded';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = cmd.icon;
            const text = document.createElement('span');
            text.textContent = cmd.label;
            left.append(icon, text);

            const cat = document.createElement('span');
            cat.className = 'cmd-item-cat';
            cat.textContent = cmd.cat;

            btn.append(left, cat);
            btn.addEventListener('click', () => {
                closeCmd();
                cmd.run();
            });
            return btn;
        });
        cmdList.replaceChildren(...nodes);
    };

    let lastFocusedBeforeCmd = null;
    const openCmd = () => {
        if (!cmdBackdrop || !cmdInput) return;
        lastFocusedBeforeCmd = document.activeElement instanceof HTMLElement ? document.activeElement : cmdTrigger;
        setMobileNav(false);
        cmdBackdrop.classList.add('open');
        cmdBackdrop.setAttribute('aria-hidden', 'false');
        cmdInput.value = '';
        filteredCommands = commands.slice();
        selectedIndex = 0;
        renderCommands();
        window.setTimeout(() => cmdInput.focus(), 40);
    };

    const closeCmd = (restoreFocus = true) => {
        if (!cmdBackdrop) return;
        cmdBackdrop.classList.remove('open');
        cmdBackdrop.setAttribute('aria-hidden', 'true');
        if (restoreFocus && lastFocusedBeforeCmd && typeof lastFocusedBeforeCmd.focus === 'function') {
            lastFocusedBeforeCmd.focus();
        }
        lastFocusedBeforeCmd = null;
    };

    if (cmdBackdrop) {
        cmdBackdrop.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab' || !cmdBackdrop.classList.contains('open')) return;
            const focusable = Array.from(cmdBackdrop.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((n) => n.offsetParent !== null);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
    if (cmdClose) cmdClose.addEventListener('click', closeCmd);
    if (cmdBackdrop) {
        cmdBackdrop.addEventListener('click', (e) => {
            if (e.target === cmdBackdrop) closeCmd();
        });
    }
    if (cmdInput) {
        cmdInput.addEventListener('input', () => {
            const q = cmdInput.value.trim().toLowerCase();
            filteredCommands = q
                ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q))
                : commands.slice();
            selectedIndex = 0;
            renderCommands();
        });
        cmdInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedIndex = (selectedIndex + 1) % Math.max(filteredCommands.length, 1);
                renderCommands();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedIndex = (selectedIndex - 1 + Math.max(filteredCommands.length, 1)) % Math.max(filteredCommands.length, 1);
                renderCommands();
            } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
                e.preventDefault();
                const chosen = filteredCommands[selectedIndex];
                closeCmd();
                chosen.run();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdBackdrop?.classList.contains('open')) closeCmd();
            else openCmd();
        } else if (e.key === 'Escape') {
            if (cmdBackdrop?.classList.contains('open')) closeCmd();
            else if (drawerPortal?.classList.contains('active')) {
                setMobileNav(false);
                mobileMenuBtn?.focus();
            }
        }
    });

    // ----------------------------------------------------------------------
    // 15. Service Worker Registration (native browser PWA install prompt)
    // ----------------------------------------------------------------------
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(() => {});
    }

    // ----------------------------------------------------------------------
    // 16. Security Lab: Spot the Risk Mini-Game, Quips & Festive Mode
    // ----------------------------------------------------------------------
    const promptEl = document.getElementById('lab-game-prompt');
    const choicesEl = document.getElementById('lab-game-choices');
    const feedbackEl = document.getElementById('lab-game-feedback');
    const scoreEl = document.getElementById('lab-game-score');
    const nextBtn = document.getElementById('lab-game-next');
    const resetBtn = document.getElementById('lab-game-reset');

    if (promptEl && choicesEl && feedbackEl && scoreEl && nextBtn && resetBtn) {
        const scenarios = [
            {
                prompt: 'A cloud bucket stores customer invoices with allUsers granted storage.objectViewer.',
                options: [
                    'Keep it public so PDFs load faster for support.',
                    'Disable public access (PAP), enable UBLA, and serve via signed URLs.'
                ],
                answer: 1,
                explanation: 'Correct! Public buckets leak invoices fast. Enforce Public Access Prevention + least privilege.'
            },
            {
                prompt: 'Urgent email from "IT-Helpdesk@c0mpany-reset.com" asks you to verify MFA in 10 minutes.',
                options: [
                    'Report phishing and verify directly in the official portal.',
                    'Click the link quickly so your account is not locked.'
                ],
                answer: 0,
                explanation: 'Nice catch! Lookalike domain ("0" for "o") + artificial urgency = classic credential phish.'
            },
            {
                prompt: 'A CI workflow needs read access to one repo, so a dev grants Roles/Owner on the GCP project.',
                options: [
                    'Use Workload Identity Federation with a scoped least-privilege role.',
                    'Ship it now and tighten IAM permissions next quarter.'
                ],
                answer: 0,
                explanation: 'Spot on! Temporary WIF tokens beat static keys and over-permissioned "next quarter" IAM.'
            },
            {
                prompt: 'A PR adds a new inline <script> inside index.html while the site uses script-src \'self\'.',
                options: [
                    'Add unsafe-inline to the CSP so the quick fix works.',
                    'Move the code into an external .js file served from self.'
                ],
                answer: 1,
                explanation: 'Zero-Trust approved! Keeping script-src \'self\' blocks XSS far better than unsafe-inline.'
            }
        ];

        let idx = 0;
        let score = 0;

        const renderRound = () => {
            const item = scenarios[idx];
            promptEl.textContent = `${idx + 1}/${scenarios.length} · ${item.prompt}`;
            feedbackEl.textContent = '';
            nextBtn.hidden = true;
            resetBtn.hidden = true;
            choicesEl.textContent = '';

            item.options.forEach((label, choiceIndex) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'lab-choice-btn';
                btn.textContent = label;
                btn.addEventListener('click', () => {
                    const allBtns = choicesEl.querySelectorAll('button');
                    allBtns.forEach((b, i) => {
                        b.disabled = true;
                        if (i === item.answer) b.classList.add('is-correct');
                        else if (i === choiceIndex) b.classList.add('is-wrong');
                    });
                    if (choiceIndex === item.answer) {
                        score += 1;
                        feedbackEl.textContent = `✓ ${item.explanation}`;
                    } else {
                        feedbackEl.textContent = `✗ ${item.explanation}`;
                    }
                    scoreEl.textContent = `Score: ${score}/${scenarios.length}`;
                    if (idx < scenarios.length - 1) nextBtn.hidden = false;
                    else resetBtn.hidden = false;
                });
                choicesEl.appendChild(btn);
            });
        };

        nextBtn.addEventListener('click', () => {
            idx += 1;
            renderRound();
        });

        resetBtn.addEventListener('click', () => {
            idx = 0;
            score = 0;
            scoreEl.textContent = `Score: 0/${scenarios.length}`;
            renderRound();
        });

        renderRound();
    }

    const quipEl = document.getElementById('lab-quip-text');
    const quipTagEl = document.getElementById('lab-quip-tag');
    const quipBtn = document.getElementById('lab-quip-next');
    if (quipEl && quipTagEl && quipBtn) {
        const quips = [
            { text: '"It\'s not DNS. There\'s no way it\'s DNS. It was DNS."', tag: '#DNS · Classic Incident Law' },
            { text: '"There is nothing more permanent than a temporary firewall rule."', tag: '#CloudSec · Production Truth' },
            { text: '"IAM *: because life is short and least privilege is a sprint away."', tag: '#IAM · Please Don\'t Do This' },
            { text: '"We rotated the secret... right after pushing it to a public repo."', tag: '#AppSec · Secret Hygiene' },
            { text: '"Santa makes a list and checks it twice — basically an ISO 27001 Stage-2 audit."', tag: '#GRC · Festive Edition' },
            { text: '"Works on my machine! — Famous last words before the CSP header stepped in."', tag: '#ZeroTrust · Strict CSP' }
        ];
        let qIdx = 0;
        quipBtn.addEventListener('click', () => {
            qIdx = (qIdx + 1) % quips.length;
            quipEl.textContent = quips[qIdx].text;
            quipTagEl.textContent = quips[qIdx].tag;
        });
    }

    const snowToggle = document.getElementById('lab-snow-toggle');
    if (snowToggle) {
        let snowLayer = null;
        const setFestive = (on) => {
            snowToggle.setAttribute('aria-pressed', String(on));
            if (on && !snowLayer) {
                snowLayer = document.createElement('div');
                snowLayer.className = 'festive-layer';
                snowLayer.setAttribute('aria-hidden', 'true');
                const glyphs = ['❄', '✦', '·', '✻'];
                for (let i = 0; i < 20; i += 1) {
                    const f = document.createElement('span');
                    f.className = 'festive-flake';
                    f.textContent = glyphs[i % glyphs.length];
                    f.style.left = `${(i * 5 + (i % 3) * 2) % 98}%`;
                    f.style.animationDuration = `${8 + (i % 6) * 2.2}s`;
                    f.style.animationDelay = `-${(i % 7) * 1.4}s`;
                    snowLayer.appendChild(f);
                }
                document.body.appendChild(snowLayer);
            } else if (!on && snowLayer) {
                snowLayer.remove();
                snowLayer = null;
            }
        };
        snowToggle.addEventListener('click', () => {
            const active = snowToggle.getAttribute('aria-pressed') === 'true';
            setFestive(!active);
        });
    }

    // ----------------------------------------------------------------------
    // 17. Anonymous Cookie-Free Analytics Beacon (First-Party Worker + D1)
    //     Respects DNT, Global Privacy Control (GPC) & local opt-out toggle
    // ----------------------------------------------------------------------
    const isTelemetryOff = () => {
        try {
            if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return true;
            return localStorage.getItem('cd_telemetry_optout') === '1';
        } catch {
            return false;
        }
    };
    const isProdHost = /^(www\.)?chinmaydhok\.com$/.test(window.location.hostname);
    if (isProdHost && !isTelemetryOff()) {
        const sendEvent = (eventType) => {
            try {
                const payload = JSON.stringify({
                    event_type: eventType,
                    path: window.location.pathname || '/',
                    device: window.innerWidth <= 860 ? 'mobile' : 'desktop',
                    referrer: document.referrer || ''
                });
                fetch('https://analytics.chinmaydhok.com/event', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: payload,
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
            else if (a.classList.contains('project-link')) sendEvent('project_click');
        });
    }

    // ----------------------------------------------------------------------
    // 18. Ecosystem App Switcher Popover & Standalone Bottom Dock
    // ----------------------------------------------------------------------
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

    const ecoWrap = document.getElementById('eco-switcher-wrap');
    const ecoBtn = document.getElementById('eco-switcher-btn');
    if (ecoWrap && ecoBtn) {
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
        ecoWrap.appendChild(menu);

        const getMenuItems = () => Array.from(menu.querySelectorAll('[role="menuitem"]'));
        const setEcoOpen = (open, restore = false, focusPos = 'first') => {
            menu.hidden = !open;
            ecoBtn.setAttribute('aria-expanded', String(open));
            if (open) {
                const items = getMenuItems();
                const target = focusPos === 'last' ? items[items.length - 1] : items[0];
                if (target) window.setTimeout(() => target.focus(), 20);
            } else if (restore) {
                ecoBtn.focus();
            }
        };

        ecoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setEcoOpen(menu.hidden);
        });
        ecoBtn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setEcoOpen(true, false, 'first');
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setEcoOpen(true, false, 'last');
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
                    setEcoOpen(false, true);
                } else {
                    setEcoOpen(false, false);
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                setEcoOpen(false, true);
            }
        });
        document.addEventListener('click', (e) => {
            if (!menu.hidden && !ecoWrap.contains(e.target)) setEcoOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.hidden) setEcoOpen(false, true);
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
