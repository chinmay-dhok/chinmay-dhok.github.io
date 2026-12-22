/* ==========================================================================
   Chinmay Dhok — Portfolio Interactive Logic (Zero-Framework ES6)
   60fps rAF animations, full keyboard accessibility, prefers-reduced-motion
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

        const delay = prefersReducedMotion ? 100 : 1800;
        window.setTimeout(() => {
            splash.classList.add('hidden');
            window.setTimeout(() => splash.remove(), 650);
        }, delay);
    });

    // ----------------------------------------------------------------------
    // 2. Theme Toggle (Dark Default + Light Mode)
    // ----------------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');
    const metaThemeColor = document.getElementById('meta-theme-color');

    const applyTheme = (theme) => {
        const valid = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', valid);
        document.body.setAttribute('data-theme', valid);
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', valid === 'dark' ? '#0f1115' : '#f8fafc');
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', valid === 'light' ? 'true' : 'false');
            themeToggle.setAttribute('aria-label', valid === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        }
    };

    const storedTheme = (() => {
        try {
            return localStorage.getItem('theme');
        } catch {
            return null;
        }
    })();

    applyTheme(storedTheme === 'light' ? 'light' : 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try {
                localStorage.setItem('theme', next);
            } catch {
                // Storage unavailable
            }
        });
    }

    // ----------------------------------------------------------------------
    // 3. Navbar Scroll State & Mobile Drawer
    // ----------------------------------------------------------------------
    const navbar = document.querySelector('.navbar');
    let scrollTicking = false;

    const updateNavbar = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 18);
        }
        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateNavbar);
            scrollTicking = true;
        }
    }, { passive: true });
    updateNavbar();

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navOverlay = document.getElementById('nav-overlay');
    const desktopMedia = window.matchMedia('(min-width: 821px)');

    const setMobileNav = (open) => {
        if (!mobileMenuBtn || !navLinks || !navOverlay) return;
        const isDesktop = desktopMedia.matches;
        const shouldOpen = Boolean(open && !isDesktop);
        navLinks.classList.toggle('open', shouldOpen);
        navOverlay.classList.toggle('active', shouldOpen);
        document.body.style.overflow = shouldOpen ? 'hidden' : '';
        navLinks.inert = isDesktop ? false : !shouldOpen;
        mobileMenuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        mobileMenuBtn.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    if (mobileMenuBtn && navLinks && navOverlay) {
        setMobileNav(false);
        mobileMenuBtn.addEventListener('click', () => {
            setMobileNav(!navLinks.classList.contains('open'));
        });
        navOverlay.addEventListener('click', () => setMobileNav(false));
        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMobileNav(false));
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('open')) {
                setMobileNav(false);
                mobileMenuBtn.focus();
            }
        });
        desktopMedia.addEventListener('change', () => setMobileNav(false));
    }

    // ----------------------------------------------------------------------
    // 4. Active Nav Indicator & Scroll Reveal
    // ----------------------------------------------------------------------
    const navItems = document.querySelectorAll('.nav-links a.nav-item');
    const trackedSections = document.querySelectorAll('section[id]');

    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                navItems.forEach((item) => {
                    item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
                });
            });
        }, { threshold: 0.25, rootMargin: '-80px 0px -55% 0px' });

        trackedSections.forEach((section) => navObserver.observe(section));

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal').forEach((el) => {
            if (prefersReducedMotion) {
                el.classList.add('visible');
            } else {
                revealObserver.observe(el);
            }
        });
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }

    // ----------------------------------------------------------------------
    // 5. Interactive 4-Pillar Security Architecture Orbit + Pointer Parallax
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
        orbitSpokes.forEach((spoke) => {
            spoke.classList.toggle('is-active', spoke.dataset.spoke === key);
        });
        orbitPillBtns.forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.orbitBtn === key);
        });

        if (orbitConsole) orbitConsole.style.setProperty('--active-pillar', info.color);
        if (orbitReadout) orbitReadout.style.setProperty('--active-pillar', info.color);
        if (readoutTitle) readoutTitle.textContent = info.title;
        if (readoutTag) readoutTag.textContent = info.tag;
        if (readoutDesc) readoutDesc.textContent = info.desc;
        if (readoutChips) {
            const chipNodes = info.chips.map((label) => {
                const span = document.createElement('span');
                span.className = 'orbit-chip';
                span.textContent = label;
                return span;
            });
            readoutChips.replaceChildren(...chipNodes);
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

    orbitPillBtns.forEach((btn) => {
        btn.addEventListener('click', () => activateOrbitNode(btn.dataset.orbitBtn));
    });

    // Subtle pointer parallax on the orbit stage
    const heroSection = document.getElementById('hero');
    const orbitStage = document.getElementById('orbit-stage');

    if (heroSection && orbitStage && !prefersReducedMotion && !isCoarsePointer) {
        let targetX = 0;
        let targetY = 0;
        let parallaxRaf = null;

        const renderParallax = () => {
            orbitStage.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
            parallaxRaf = null;
        };

        heroSection.addEventListener('pointermove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            targetX = nx * 16;
            targetY = ny * 12;
            if (!parallaxRaf) {
                parallaxRaf = window.requestAnimationFrame(renderParallax);
            }
        }, { passive: true });

        heroSection.addEventListener('pointerleave', () => {
            targetX = 0;
            targetY = 0;
            if (!parallaxRaf) {
                parallaxRaf = window.requestAnimationFrame(renderParallax);
            }
        });
    }

    // ----------------------------------------------------------------------
    // 6. Animated Metric Count-Ups
    // ----------------------------------------------------------------------
    const counters = document.querySelectorAll('[data-count-to]');

    const animateCounter = (el) => {
        const target = Number(el.dataset.countTo);
        if (!Number.isFinite(target)) return;

        if (prefersReducedMotion) {
            el.textContent = target.toLocaleString();
            return;
        }

        const duration = 1100;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            // Smooth easeOutQuart
            const eased = 1 - Math.pow(1 - progress, 4);
            const value = Math.round(eased * target);
            el.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                el.textContent = target.toLocaleString();
            }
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
            }, { threshold: 0.4 });
            counters.forEach((counter) => counterObserver.observe(counter));
        } else {
            counters.forEach(animateCounter);
        }
    }

    // ----------------------------------------------------------------------
    // 7. Sliding Capability Tabs (WAI-ARIA Keyboard Accessible)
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
        panels.forEach((panel) => {
            const show = panel.id === targetId;
            panel.hidden = !show;
        });
        positionSlider(tab);
        if (moveFocus) tab.focus();
    };

    if (tabs.length) {
        const initialTab = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
        positionSlider(initialTab);

        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => selectTab(tab));
            tab.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    selectTab(tabs[(index + 1) % tabs.length], true);
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    selectTab(tabs[(index - 1 + tabs.length) % tabs.length], true);
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    selectTab(tabs[0], true);
                } else if (e.key === 'End') {
                    e.preventDefault();
                    selectTab(tabs[tabs.length - 1], true);
                }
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

    // ----------------------------------------------------------------------
    // 8. Filterable Project Showcase + Spotlight Hover Tilt
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsCount = document.getElementById('projects-count');

    const updateProjectCount = (visible) => {
        if (!projectsCount) return;
        projectsCount.textContent = `Showing ${visible} of ${projectCards.length}`;
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });

            let visibleCount = 0;
            projectCards.forEach((card) => {
                const categories = (card.dataset.categories || '').split(/\s+/);
                const matches = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !matches);
                if (matches) visibleCount += 1;
            });
            updateProjectCount(visibleCount);
        });
    });

    updateProjectCount(projectCards.length);

    if (!prefersReducedMotion && !isCoarsePointer) {
        projectCards.forEach((card) => {
            let rafId = null;
            let lastEvent = null;

            const updateTilt = () => {
                if (!lastEvent) {
                    rafId = null;
                    return;
                }
                const rect = card.getBoundingClientRect();
                const px = (lastEvent.clientX - rect.left) / rect.width;
                const py = (lastEvent.clientY - rect.top) / rect.height;

                const rotateY = (px - 0.5) * 6;
                const rotateX = (0.5 - py) * 5;

                card.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
                card.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
                card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
                rafId = null;
            };

            card.addEventListener('pointermove', (e) => {
                lastEvent = e;
                if (!rafId) {
                    rafId = window.requestAnimationFrame(updateTilt);
                }
            }, { passive: true });

            card.addEventListener('pointerleave', () => {
                lastEvent = null;
                if (rafId) {
                    window.cancelAnimationFrame(rafId);
                    rafId = null;
                }
                card.style.transform = '';
            });
        });
    }

    // ----------------------------------------------------------------------
    // 9. Expandable Microsoft Certifications Accordion
    // ----------------------------------------------------------------------
    const certItems = document.querySelectorAll('.cert-item');

    certItems.forEach((item) => {
        const trigger = item.querySelector('.cert-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', () => {
            const willOpen = !item.classList.contains('open');
            certItems.forEach((other) => {
                const otherBtn = other.querySelector('.cert-trigger');
                other.classList.remove('open');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            });

            if (willOpen) {
                item.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ----------------------------------------------------------------------
    // 10. PWA Install Prompt & Service Worker Registration
    // ----------------------------------------------------------------------
    let deferredPrompt = null;
    const installBtn = document.getElementById('install-btn');

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installBtn) installBtn.classList.add('show');
    });

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBtn.classList.remove('show');
        });
    }

    window.addEventListener('appinstalled', () => {
        if (installBtn) installBtn.classList.remove('show');
        deferredPrompt = null;
    });

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(() => {
            // Silently ignore registration errors in unsupported/restricted contexts
        });
    }
})();
