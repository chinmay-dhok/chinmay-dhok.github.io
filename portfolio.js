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
            metaThemeColor.setAttribute('content', valid === 'dark' ? '#131314' : '#ffffff');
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
    // 3. Scroll Progress Bar, Navbar State & Scroll-Drawn Timeline Line
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const timeline = document.getElementById('timeline');
    const timelineFill = document.getElementById('timeline-fill');
    let scrollTicking = false;

    const updateOnScroll = () => {
        const sy = window.scrollY || 0;
        if (navbar) navbar.classList.toggle('scrolled', sy > 18);

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(Math.max(sy / docHeight, 0), 1) : 0;
            scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        if (timeline && timelineFill) {
            const rect = timeline.getBoundingClientRect();
            const vh = window.innerHeight;
            const progress = Math.min(Math.max((vh * 0.72 - rect.top) / rect.height, 0), 1);
            timelineFill.style.transform = `scaleY(${progress.toFixed(4)})`;
        }

        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateOnScroll);
            scrollTicking = true;
        }
    }, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    updateOnScroll();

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

        document.querySelectorAll('.reveal').forEach((el) => {
            if (prefersReducedMotion) el.classList.add('visible');
            else revealObserver.observe(el);
        });
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }

    // ----------------------------------------------------------------------
    // 6. Interactive Security Constellation Canvas (#security-field)
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('security-field');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
            let width = 0;
            let height = 0;
            let dpr = 1;
            let animId = null;
            const mouse = { x: -9999, y: -9999 };
            const nodes = [];

            const initCanvas = () => {
                dpr = Math.min(window.devicePixelRatio || 1, 2);
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = Math.floor(width * dpr);
                canvas.height = Math.floor(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                const targetCount = width < 640 ? 22 : width < 1024 ? 36 : 52;
                nodes.length = 0;
                const colors = ['#60a5fa', '#34d399', '#a78bfa', '#f472b6', '#fbbf24'];
                for (let i = 0; i < targetCount; i += 1) {
                    nodes.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.28,
                        vy: (Math.random() - 0.5) * 0.28,
                        r: 1.2 + Math.random() * 1.4,
                        c: colors[i % colors.length]
                    });
                }
            };

            const draw = () => {
                ctx.clearRect(0, 0, width, height);
                const maxDist = width < 640 ? 110 : 145;

                for (let i = 0; i < nodes.length; i += 1) {
                    const a = nodes[i];
                    a.x += a.vx;
                    a.y += a.vy;
                    if (a.x < 0 || a.x > width) a.vx *= -1;
                    if (a.y < 0 || a.y > height) a.vy *= -1;

                    // Soft cursor attraction
                    if (!isCoarsePointer) {
                        const dxm = mouse.x - a.x;
                        const dym = mouse.y - a.y;
                        const dm = Math.hypot(dxm, dym);
                        if (dm < 170 && dm > 1) {
                            ctx.beginPath();
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(mouse.x, mouse.y);
                            ctx.strokeStyle = `rgba(147, 197, 253, ${(1 - dm / 170) * 0.22})`;
                            ctx.lineWidth = 0.9;
                            ctx.stroke();
                        }
                    }

                    for (let j = i + 1; j < nodes.length; j += 1) {
                        const b = nodes[j];
                        const dist = Math.hypot(a.x - b.x, a.y - b.y);
                        if (dist < maxDist) {
                            ctx.beginPath();
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(b.x, b.y);
                            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / maxDist) * 0.14})`;
                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }
                    }

                    ctx.beginPath();
                    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                    ctx.fillStyle = a.c;
                    ctx.globalAlpha = 0.55;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }

                animId = window.requestAnimationFrame(draw);
            };

            initCanvas();
            animId = window.requestAnimationFrame(draw);

            let resizeTimer = null;
            window.addEventListener('resize', () => {
                window.clearTimeout(resizeTimer);
                resizeTimer = window.setTimeout(initCanvas, 180);
            }, { passive: true });

            if (!isCoarsePointer) {
                window.addEventListener('pointermove', (e) => {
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
                } else if (!document.hidden && !animId) {
                    animId = window.requestAnimationFrame(draw);
                }
            });
        }
    }

    // ----------------------------------------------------------------------
    // 7. Cursor-Tracked Spotlight Hairline Border Glow (Desktop Only)
    // ----------------------------------------------------------------------
    if (!isCoarsePointer) {
        document.querySelectorAll('.spotlight').forEach((el) => {
            let rafId = null;
            let lastEvent = null;
            const render = () => {
                if (!lastEvent) { rafId = null; return; }
                const rect = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${(lastEvent.clientX - rect.left).toFixed(1)}px`);
                el.style.setProperty('--my', `${(lastEvent.clientY - rect.top).toFixed(1)}px`);
                rafId = null;
            };
            el.addEventListener('pointermove', (e) => {
                lastEvent = e;
                if (!rafId) rafId = window.requestAnimationFrame(render);
            }, { passive: true });
        });
    }

    // ----------------------------------------------------------------------
    // 8. Magnetic Hero CTA Buttons (Desktop Only)
    // ----------------------------------------------------------------------
    if (!prefersReducedMotion && !isCoarsePointer) {
        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('pointermove', (e) => {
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
    const orbitData = {
        cloud: {
            title: 'Cloud Security',
            tag: 'GCP · Azure · AWS',
            color: 'var(--c-cloud)',
            desc: 'Zero-Trust IAM & GCP PAM as Terraform code, UBLA/PAP bucket hardening, Tailscale replacing legacy VPNs, and 42 critical SCC findings resolved.',
            chips: ['Terraform IaC', 'Zero Trust', 'Tailscale']
        },
        appsec: {
            title: 'Application Security',
            tag: 'Web · Mobile · API',
            color: 'var(--c-app)',
            desc: 'Offensive VAPT across web, mobile, and ad-tech platforms, CVSS risk re-rating, OWASP Top 10 remediation, and BIMI/DMARC p=reject defense.',
            chips: ['Burp Suite', 'OWASP', 'CVSS Triage']
        },
        codesec: {
            title: 'Code & Supply Chain',
            tag: '524+ Repos Audited',
            color: 'var(--c-code)',
            desc: 'Org-wide repository auditing confirming zero active IOCs, CVE patching across 42 repos, strict semantic version pinning, and CI/CD dashboards.',
            chips: ['GitHub Actions', 'SCA Pinning', 'CI/CD Gates']
        },
        grc: {
            title: 'GRC & Compliance',
            tag: 'ISO 27001 · SOC 2',
            color: 'var(--c-grc)',
            desc: 'Led ISO 27001:2022 Stage-2 surveillance (zero major NCs), clean SOC 2 Type II lifecycle, GDPR/CCPA/DPDPA reviews, and 54 modernized policies.',
            chips: ['ISO 27001', 'SOC 2 Type II', 'TPRM / DPIA']
        },
        aisec: {
            title: 'AI SecOps Multiplier',
            tag: 'Gemini · Claude · RAG',
            color: 'var(--c-ai)',
            desc: 'LLM knowledge base auto-answering vendor TPRM forms, AI-assisted VAPT replication & triage, and DevFlowBot human-in-the-loop PR automation.',
            chips: ['LLM TPRM', 'Auto-Triage', 'DevFlowBot']
        }
    };

    const orbitNodes = document.querySelectorAll('.orbit-node');
    const orbitSpokes = document.querySelectorAll('.orbit-spoke');
    const orbitPillBtns = document.querySelectorAll('.orbit-pill-btn');
    const orbitReadout = document.getElementById('orbit-readout');
    const orbitConsole = document.getElementById('orbit-console');
    const readoutTitle = document.getElementById('orbit-readout-title');
    const readoutTag = document.getElementById('orbit-readout-tag');
    const readoutDesc = document.getElementById('orbit-readout-desc');
    const readoutChips = document.getElementById('orbit-readout-chips');

    const activateOrbitNode = (key) => {
        const info = orbitData[key];
        if (!info) return;

        orbitNodes.forEach((node) => {
            const active = node.dataset.node === key;
            node.classList.toggle('is-active', active);
            node.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        orbitSpokes.forEach((spoke) => spoke.classList.toggle('is-active', spoke.dataset.spoke === key));
        orbitPillBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.orbitBtn === key));

        if (orbitConsole) orbitConsole.style.setProperty('--active-pillar', info.color);
        if (orbitReadout) orbitReadout.style.setProperty('--active-pillar', info.color);
        if (readoutTitle) readoutTitle.textContent = info.title;
        if (readoutTag) readoutTag.textContent = info.tag;
        if (readoutDesc) readoutDesc.textContent = info.desc;
        if (readoutChips) {
            const nodesToMount = info.chips.map((label) => {
                const span = document.createElement('span');
                span.className = 'orbit-chip';
                span.textContent = label;
                return span;
            });
            readoutChips.replaceChildren(...nodesToMount);
        }
    };

    orbitNodes.forEach((node) => {
        const key = node.dataset.node;
        node.addEventListener('click', () => activateOrbitNode(key));
        node.addEventListener('mouseenter', () => activateOrbitNode(key));
        node.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateOrbitNode(key);
            }
        });
    });
    orbitPillBtns.forEach((btn) => btn.addEventListener('click', () => activateOrbitNode(btn.dataset.orbitBtn)));

    // Gentle 3D gyroscopic tilt on radar console (desktop only)
    if (orbitConsole && !prefersReducedMotion && !isCoarsePointer) {
        let tiltRaf = null;
        let tiltEvent = null;
        const applyTilt = () => {
            if (!tiltEvent) { tiltRaf = null; return; }
            const rect = orbitConsole.getBoundingClientRect();
            const px = (tiltEvent.clientX - rect.left) / rect.width - 0.5;
            const py = (tiltEvent.clientY - rect.top) / rect.height - 0.5;
            orbitConsole.style.transform = `perspective(1000px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 6.5).toFixed(2)}deg)`;
            tiltRaf = null;
        };
        orbitConsole.addEventListener('pointermove', (e) => {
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
    // 12. Filterable Project Showcase + Staggered Reveal + 3D Tilt
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsCount = document.getElementById('projects-count');

    const updateProjectCount = (visible) => {
        if (projectsCount) projectsCount.textContent = `Showing ${visible} of ${projectCards.length}`;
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
            projectCards.forEach((card) => {
                const cats = (card.dataset.categories || '').split(/\s+/);
                const matches = filter === 'all' || cats.includes(filter);
                card.classList.toggle('is-hidden', !matches);
                card.classList.remove('is-entering');
                if (matches) {
                    if (!prefersReducedMotion) {
                        card.style.animationDelay = `${visible * 45}ms`;
                        void card.offsetWidth;
                        card.classList.add('is-entering');
                    }
                    visible += 1;
                }
            });
            updateProjectCount(visible);
        });
    });
    updateProjectCount(projectCards.length);

    if (!prefersReducedMotion && !isCoarsePointer) {
        projectCards.forEach((card) => {
            let rafId = null;
            let lastEvent = null;
            const updateTilt = () => {
                if (!lastEvent) { rafId = null; return; }
                const rect = card.getBoundingClientRect();
                const px = (lastEvent.clientX - rect.left) / rect.width;
                const py = (lastEvent.clientY - rect.top) / rect.height;
                card.style.transform = `perspective(960px) rotateX(${((0.5 - py) * 4.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5.2).toFixed(2)}deg) translateY(-3px)`;
                rafId = null;
            };
            card.addEventListener('pointermove', (e) => {
                lastEvent = e;
                if (!rafId) rafId = window.requestAnimationFrame(updateTilt);
            }, { passive: true });
            card.addEventListener('pointerleave', () => {
                lastEvent = null;
                if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
                card.style.transform = '';
            });
        });
    }

    // ----------------------------------------------------------------------
    // 13. Microsoft Certifications Accordion (7 Certs)
    // ----------------------------------------------------------------------
    const certItems = document.querySelectorAll('.cert-item');
    certItems.forEach((item) => {
        const trigger = item.querySelector('.cert-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
            const willOpen = !item.classList.contains('open');
            certItems.forEach((other) => {
                other.classList.remove('open');
                other.querySelector('.cert-trigger')?.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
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
        { label: 'Go to Impact & Metrics', cat: 'Section', icon: 'insights', run: () => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Explore Cloud Security Pillar', cat: '4 Pillars', icon: 'cloud', run: () => { selectTab(document.getElementById('tab-cloud')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore AppSec / VAPT Pillar', cat: '4 Pillars', icon: 'bug_report', run: () => { selectTab(document.getElementById('tab-app')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore CodeSec & Supply Chain Pillar', cat: '4 Pillars', icon: 'code', run: () => { selectTab(document.getElementById('tab-code')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'Explore GRC & Compliance Pillar', cat: '4 Pillars', icon: 'fact_check', run: () => { selectTab(document.getElementById('tab-grc')); document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }); } },
        { label: 'View Featured Projects', cat: 'Section', icon: 'deployed_code', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Launch CyberSkills Academy (113 hrs)', cat: 'Live App', icon: 'school', run: () => window.open('https://chinmay-dhok.github.io/learning/', '_blank', 'noopener,noreferrer') },
        { label: 'Launch Risk & Claims Medallion Platform', cat: 'Live App', icon: 'layers', run: () => window.open('https://chinmay-dhok.github.io/marsh-de-interview-bootcamp/', '_blank', 'noopener,noreferrer') },
        { label: 'Open AI Strategy Playbook', cat: 'On-Site', icon: 'auto_awesome', run: () => { window.location.href = 'strategic-playbook.html'; } },
        { label: 'Open Gemini Spark Library', cat: 'On-Site', icon: 'bolt', run: () => { window.location.href = 'gemini-spark.html'; } },
        { label: 'Career Timeline', cat: 'Section', icon: 'timeline', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Microsoft Certifications (7)', cat: 'Section', icon: 'workspace_premium', run: () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }) },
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

    const openCmd = () => {
        if (!cmdBackdrop || !cmdInput) return;
        setMobileNav(false);
        cmdBackdrop.classList.add('open');
        cmdBackdrop.setAttribute('aria-hidden', 'false');
        cmdInput.value = '';
        filteredCommands = commands.slice();
        selectedIndex = 0;
        renderCommands();
        window.setTimeout(() => cmdInput.focus(), 40);
    };

    const closeCmd = () => {
        if (!cmdBackdrop) return;
        cmdBackdrop.classList.remove('open');
        cmdBackdrop.setAttribute('aria-hidden', 'true');
    };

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
    // 15. PWA Install Prompt & Service Worker Registration
    // ----------------------------------------------------------------------
    let deferredPrompt = null;
    const installBtns = [
        document.getElementById('install-btn'),
        document.getElementById('drawer-install-btn')
    ].filter(Boolean);

    const setInstallVisible = (show) => {
        installBtns.forEach((b) => b.classList.toggle('show', show));
    };

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        setInstallVisible(true);
    });

    installBtns.forEach((btn) => {
        btn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            setInstallVisible(false);
        });
    });

    window.addEventListener('appinstalled', () => {
        setInstallVisible(false);
        deferredPrompt = null;
    });

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(() => {});
    }
})();
