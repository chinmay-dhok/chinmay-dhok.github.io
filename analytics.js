/* Analytics Studio v3 — Native M3 SVG Charts, Slicers, IP & Network Telemetry Log */
(() => {
    'use strict';

    const API_BASE = 'https://analytics.chinmaydhok.com';
    const STORAGE_KEY = 'cd_analytics_token';
    const SVG_NS = 'http://www.w3.org/2000/svg';

    const regionNames = (typeof Intl !== 'undefined' && Intl.DisplayNames)
        ? new Intl.DisplayNames(['en'], { type: 'region' })
        : null;
    const countryName = (code) => {
        if (!code || code === 'XX') return 'Unknown';
        const upper = String(code).toUpperCase();
        if (!/^[A-Z]{2}$/.test(upper)) return String(code);
        try { return regionNames ? (regionNames.of(upper) || upper) : upper; } catch { return upper; }
    };

    const state = {
        days: '30',
        eventType: '',
        device: '',
        country: '',
        search: '',
        data: null
    };

    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined) n.textContent = text;
        return n;
    };

    const svgEl = (tag, attrs = {}) => {
        const n = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
        return n;
    };

    const authCard = document.getElementById('auth-card');
    const authForm = document.getElementById('analytics-auth-form');
    const tokenInput = document.getElementById('admin-token-input');
    const authError = document.getElementById('auth-error');
    const statsView = document.getElementById('stats-view');
    const countrySelect = document.getElementById('country-select');
    const searchInput = document.getElementById('search-input');
    const refreshBtn = document.getElementById('refresh-btn');
    const exportBtn = document.getElementById('export-btn');
    const lockBtn = document.getElementById('lock-btn');

    const kpiGrid = document.getElementById('kpi-grid');
    const trendChart = document.getElementById('trend-chart');
    const trendChip = document.getElementById('trend-chip');
    const donutChart = document.getElementById('donut-chart');
    const recentTbody = document.getElementById('recent-tbody');

    const lists = {
        pages: [document.getElementById('list-pages'), document.getElementById('chip-pages'), 'path'],
        networks: [document.getElementById('list-networks'), document.getElementById('chip-networks'), 'as_org'],
        cities: [document.getElementById('list-cities'), document.getElementById('chip-cities'), 'city'],
        countries: [document.getElementById('list-countries'), document.getElementById('chip-countries'), 'country'],
        devices: [document.getElementById('list-devices'), document.getElementById('chip-devices'), 'device'],
        referrers: [document.getElementById('list-referrers'), document.getElementById('chip-referrers'), 'referrer_host']
    };
    const chipLogs = document.getElementById('chip-logs');

    const TYPE_META = {
        pageview: { label: 'Page Views', color: '#8ab4f8' },
        resume_download: { label: 'Resume', color: '#81c995' },
        project_click: { label: 'Projects', color: '#c58af9' },
        secbot_patch: { label: 'SecBot', color: '#fdd663' }
    };

    const renderKpis = (data) => {
        kpiGrid.textContent = '';
        const byType = Object.fromEntries((data.by_type || []).map((r) => [r.event_type, r.count]));
        const items = [
            { label: 'Total Events', value: data.total_events || 0, sub: `Last ${data.days} days`, color: '#8ab4f8' },
            { label: 'Unique IPs', value: data.unique_ips || 0, sub: 'Distinct visitors', color: '#f28b82' },
            { label: 'Page Views', value: byType.pageview || 0, sub: 'All pages', color: '#60a5fa' },
            { label: 'Resume PDFs', value: byType.resume_download || 0, sub: 'Downloads', color: '#81c995' },
            { label: 'Project Clicks', value: byType.project_click || 0, sub: 'Outbounds', color: '#c58af9' }
        ];
        items.forEach((it) => {
            const box = el('div', 'dash-kpi');
            const bar = el('div', 'dash-kpi-bar');
            bar.style.background = it.color;
            box.append(bar, el('div', 'dash-kpi-label', it.label), el('div', 'dash-kpi-value', String(it.value)), el('div', 'dash-kpi-sub', it.sub));
            kpiGrid.appendChild(box);
        });
    };

    const renderTrendChart = (daily) => {
        trendChart.textContent = '';
        trendChip.textContent = `Last ${state.days}d`;
        if (!daily || !daily.length) {
            trendChart.appendChild(el('p', 'dash-empty', 'No trend data for the current filters yet.'));
            return;
        }
        const W = 560;
        const H = 195;
        const padL = 34;
        const padB = 26;
        const padT = 12;
        const maxVal = Math.max(1, ...daily.map((d) => d.count));
        const plotW = W - padL - 10;
        const plotH = H - padT - padB;
        const barW = Math.max(8, Math.min(38, (plotW / daily.length) * 0.65));
        const step = plotW / daily.length;

        const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'dash-trend-svg', role: 'img', 'aria-label': 'Daily activity bar chart' });
        const defs = svgEl('defs');
        const grad = svgEl('linearGradient', { id: 'trendGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
        grad.append(
            svgEl('stop', { offset: '0%', 'stop-color': '#8ab4f8' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#81c995', 'stop-opacity': '0.75' })
        );
        defs.appendChild(grad);
        svg.appendChild(defs);

        [0, 0.5, 1].forEach((f) => {
            const y = padT + plotH - f * plotH;
            svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - 10, y2: y, stroke: 'rgba(148,163,184,0.2)', 'stroke-dasharray': f === 0 ? '' : '3 4' }));
            const lbl = svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', fill: 'var(--text-muted)', 'font-size': '10' });
            lbl.textContent = String(Math.round(maxVal * f));
            svg.appendChild(lbl);
        });

        daily.forEach((d, i) => {
            const h = Math.max(4, (d.count / maxVal) * plotH);
            const x = padL + i * step + (step - barW) / 2;
            const y = padT + plotH - h;
            const rect = svgEl('rect', { x, y, width: barW, height: h, rx: '4', fill: 'url(#trendGrad)' });
            const title = svgEl('title');
            title.textContent = `${d.day}: ${d.count} event${d.count === 1 ? '' : 's'}`;
            rect.appendChild(title);
            svg.appendChild(rect);
            if (daily.length <= 12 || i === 0 || i === daily.length - 1 || i % Math.ceil(daily.length / 6) === 0) {
                const t = svgEl('text', { x: x + barW / 2, y: H - 6, 'text-anchor': 'middle', fill: 'var(--text-muted)', 'font-size': '9.5' });
                t.textContent = d.day.slice(5);
                svg.appendChild(t);
            }
        });
        trendChart.appendChild(svg);
    };

    const renderDonut = (byType) => {
        donutChart.textContent = '';
        const total = (byType || []).reduce((acc, r) => acc + r.count, 0);
        if (!total) {
            donutChart.appendChild(el('p', 'dash-empty', 'No events recorded yet.'));
            return;
        }
        const svg = svgEl('svg', { viewBox: '0 0 120 120', class: 'dash-donut-svg', role: 'img', 'aria-label': 'Event mix donut chart' });
        const r = 44;
        const c = 2 * Math.PI * r;
        let offset = 0;

        svg.appendChild(svgEl('circle', { cx: 60, cy: 60, r, fill: 'none', stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 16 }));
        byType.forEach((row) => {
            const frac = row.count / total;
            const dash = frac * c;
            const meta = TYPE_META[row.event_type] || { label: row.event_type, color: '#94a3b8' };
            const seg = svgEl('circle', {
                cx: 60, cy: 60, r, fill: 'none', stroke: meta.color, 'stroke-width': 16,
                'stroke-dasharray': `${dash} ${c - dash}`, 'stroke-dashoffset': String(-offset),
                transform: 'rotate(-90 60 60)'
            });
            const title = svgEl('title');
            title.textContent = `${meta.label}: ${row.count} (${Math.round(frac * 100)}%)`;
            seg.appendChild(title);
            svg.appendChild(seg);
            offset += dash;
        });

        const centerNum = svgEl('text', { x: 60, y: 58, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': '18', 'font-weight': '700' });
        centerNum.textContent = String(total);
        const centerSub = svgEl('text', { x: 60, y: 73, 'text-anchor': 'middle', fill: 'var(--text-muted)', 'font-size': '8.5' });
        centerSub.textContent = 'EVENTS';
        svg.append(centerNum, centerSub);

        const legend = el('div', 'dash-legend');
        byType.forEach((row) => {
            const meta = TYPE_META[row.event_type] || { label: row.event_type, color: '#94a3b8' };
            const item = el('div', 'dash-legend-item');
            const left = el('span');
            const dot = el('span', 'dash-legend-dot');
            dot.style.background = meta.color;
            left.append(dot, document.createTextNode(meta.label));
            item.append(left, el('strong', '', String(row.count)));
            legend.appendChild(item);
        });
        donutChart.append(svg, legend);
    };

    const renderBars = (container, chip, rows, keyName) => {
        container.textContent = '';
        const q = state.search.trim().toLowerCase();
        const labelFor = (row) => keyName === 'country' ? countryName(row[keyName]) : (row[keyName] || 'Unknown');
        const filtered = q
            ? (rows || []).filter((r) =>
                labelFor(r).toLowerCase().includes(q) || String(r[keyName] || '').toLowerCase().includes(q))
            : (rows || []);
        chip.textContent = String(filtered.length);
        if (!filtered.length) {
            container.appendChild(el('p', 'dash-empty', q ? 'No matches for search.' : 'No events recorded yet.'));
            return;
        }
        const total = filtered.reduce((acc, r) => acc + r.count, 0) || 1;
        const max = Math.max(1, ...filtered.map((r) => r.count));
        filtered.forEach((row) => {
            const pct = Math.round((row.count / total) * 100);
            const widthPct = Math.max(4, Math.round((row.count / max) * 100));
            const item = el('div', 'dash-bar-item');
            const meta = el('div', 'dash-bar-meta');
            meta.append(el('span', 'dash-bar-name', labelFor(row)), el('span', 'dash-bar-val', `${row.count} (${pct}%)`));
            const track = el('div', 'dash-bar-track');
            const fill = el('div', 'dash-bar-fill');
            fill.style.width = `${widthPct}%`;
            track.appendChild(fill);
            item.append(meta, track);
            container.appendChild(item);
        });
    };

    const renderRecent = (rows) => {
        recentTbody.textContent = '';
        const q = state.search.trim().toLowerCase();
        const filtered = q
            ? (rows || []).filter((r) =>
                [r.ip, r.city, r.region, r.country, countryName(r.country), r.as_org, r.path, r.referrer_host, r.event_type]
                    .some((v) => String(v || '').toLowerCase().includes(q)))
            : (rows || []);
        chipLogs.textContent = String(filtered.length);
        if (!filtered.length) {
            const tr = el('tr');
            const td = el('td', 'dash-empty', 'No matching events yet.');
            td.colSpan = 9;
            tr.appendChild(td);
            recentTbody.appendChild(tr);
            return;
        }
        filtered.forEach((r) => {
            const tr = el('tr');
            const fullCountry = r.country ? countryName(r.country) : '';
            const loc = [r.city, fullCountry].filter(Boolean).join(', ') || '—';
            const net = r.as_org ? `${r.as_org}${r.asn ? ` (AS${r.asn})` : ''}` : '—';
            const proto = [r.tls_ver, r.http_proto].filter(Boolean).join(' / ') || '—';
            [r.ts || '—', r.ip || '—', loc, net, r.event_type || '—', r.path || '/', r.device || '—', r.referrer_host || 'direct', proto]
                .forEach((val) => tr.appendChild(el('td', '', String(val))));
            recentTbody.appendChild(tr);
        });
    };

    const syncCountryDropdown = (countries) => {
        const current = state.country;
        countrySelect.textContent = '';
        const allOpt = el('option', '', 'All countries');
        allOpt.value = '';
        countrySelect.appendChild(allOpt);
        (countries || [])
            .map((code) => ({ code, label: countryName(code) }))
            .sort((a, b) => a.label.localeCompare(b.label))
            .forEach(({ code, label }) => {
                const opt = el('option', '', label);
                opt.value = code;
                if (code === current) opt.selected = true;
                countrySelect.appendChild(opt);
            });
    };

    const renderAll = () => {
        if (!state.data) return;
        renderKpis(state.data);
        renderTrendChart(state.data.daily);
        renderDonut(state.data.by_type);
        renderBars(lists.pages[0], lists.pages[1], state.data.top_pages, lists.pages[2]);
        renderBars(lists.networks[0], lists.networks[1], state.data.networks, lists.networks[2]);
        renderBars(lists.cities[0], lists.cities[1], state.data.cities, lists.cities[2]);
        renderBars(lists.countries[0], lists.countries[1], state.data.countries, lists.countries[2]);
        renderBars(lists.devices[0], lists.devices[1], state.data.devices, lists.devices[2]);
        renderBars(lists.referrers[0], lists.referrers[1], state.data.referrers, lists.referrers[2]);
        renderRecent(state.data.recent_events);
        syncCountryDropdown(state.data.all_countries);
    };

    const loadingCard = document.getElementById('dash-loading');
    const errorCard = document.getElementById('dash-error-card');
    const errorMsg = document.getElementById('dash-error-msg');
    const retryBtn = document.getElementById('retry-btn');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');

    let activeController = null;
    let activeRequestId = 0;

    const loadStats = async (token, fromSaved = false) => {
        if (activeController) activeController.abort();
        const controller = new AbortController();
        activeController = controller;
        const reqId = ++activeRequestId;

        authError.hidden = true;
        errorCard.hidden = true;
        loadingCard.hidden = false;
        const params = new URLSearchParams({ days: state.days });
        if (state.eventType) params.set('event_type', state.eventType);
        if (state.device) params.set('device', state.device);
        if (state.country) params.set('country', state.country);

        let timedOut = false;
        const timer = window.setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, 8000);

        try {
            const res = await fetch(`${API_BASE}/stats?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` },
                cache: 'no-store',
                signal: controller.signal
            });
            if (reqId !== activeRequestId) return;
            if (res.status === 401) {
                sessionStorage.removeItem(STORAGE_KEY);
                authCard.hidden = false;
                statsView.hidden = true;
                authError.textContent = 'Invalid admin token.';
                authError.hidden = false;
                return;
            }
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            if (reqId !== activeRequestId) return;
            if (!json || typeof json !== 'object' || !Array.isArray(json.recent_events)) {
                throw new Error('Unexpected analytics response format');
            }
            state.data = json;
            sessionStorage.setItem(STORAGE_KEY, token);
            authCard.hidden = true;
            statsView.hidden = false;
            const updChip = document.getElementById('updated-chip');
            if (updChip) {
                updChip.textContent = `Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
                updChip.hidden = false;
            }
            renderAll();
        } catch (err) {
            if (reqId !== activeRequestId) return;
            if (err && err.name === 'AbortError' && !timedOut) return;
            const msg = timedOut
                ? 'Request timed out after 8s. Please retry.'
                : `Could not reach analytics API (${err && err.message ? err.message : 'offline'}).`;
            if (authCard.hidden || fromSaved) {
                errorMsg.textContent = msg;
                errorCard.hidden = false;
            } else {
                authError.textContent = msg;
                authError.hidden = false;
            }
        } finally {
            window.clearTimeout(timer);
            if (reqId === activeRequestId) {
                activeController = null;
                loadingCard.hidden = true;
                if (refreshBtn) {
                    refreshBtn.disabled = false;
                    refreshBtn.textContent = '↻ Refresh';
                }
            }
        }
    };

    const reloadIfUnlocked = () => {
        const t = sessionStorage.getItem(STORAGE_KEY);
        if (t) loadStats(t, true);
    };

    const bindPills = (selector, attr, key) => {
        document.querySelectorAll(`${selector} .dash-pill`).forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll(`${selector} .dash-pill`).forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state[key] = btn.getAttribute(attr) || '';
                reloadIfUnlocked();
            });
        });
    };

    bindPills('#range-pills', 'data-days', 'days');
    bindPills('#type-pills', 'data-type', 'eventType');
    bindPills('#device-pills', 'data-device', 'device');

    countrySelect.addEventListener('change', () => {
        state.country = countrySelect.value || '';
        reloadIfUnlocked();
    });

    let searchTimer = null;
    searchInput.addEventListener('input', () => {
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(() => {
            state.search = searchInput.value || '';
            renderAll();
        }, 200);
    });

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            state.days = '30';
            state.eventType = '';
            state.device = '';
            state.country = '';
            state.search = '';
            searchInput.value = '';
            countrySelect.value = '';
            document.querySelectorAll('#range-pills .dash-pill').forEach((b) => b.classList.toggle('active', b.getAttribute('data-days') === '30'));
            document.querySelectorAll('#type-pills .dash-pill').forEach((b) => b.classList.toggle('active', (b.getAttribute('data-type') || '') === ''));
            document.querySelectorAll('#device-pills .dash-pill').forEach((b) => b.classList.toggle('active', (b.getAttribute('data-device') || '') === ''));
            reloadIfUnlocked();
        });
    }

    if (retryBtn) retryBtn.addEventListener('click', reloadIfUnlocked);

    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            refreshBtn.disabled = true;
            refreshBtn.textContent = 'Refreshing…';
            reloadIfUnlocked();
        });
    }

    document.querySelectorAll('#bd-tabs [data-bd]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-bd');
            document.querySelectorAll('#bd-tabs [data-bd]').forEach((b) => b.classList.toggle('active', b === btn));
            document.querySelectorAll('.dash-bd-pane').forEach((p) => {
                p.hidden = p.getAttribute('data-bd-pane') !== target;
            });
        });
    });

    exportBtn.addEventListener('click', () => {
        if (!state.data) return;
        const rows = [['ts', 'ip', 'city', 'country', 'asn', 'as_org', 'event_type', 'path', 'device', 'referrer_host', 'http_proto', 'tls_ver']];
        (state.data.recent_events || []).forEach((r) => {
            rows.push([r.ts, r.ip, r.city, r.country ? countryName(r.country) : '', r.asn, r.as_org, r.event_type, r.path, r.device, r.referrer_host, r.http_proto, r.tls_ver]);
        });
        const safeCsvCell = (v) => {
            const s = String(v ?? '');
            return /^[\s]*[=+\-@\t\r]/.test(s) ? "'" + s : s;
        };
        const csv = rows.map((r) => r.map((v) => `"${safeCsvCell(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chinmaydhok-analytics-${state.days}d.csv`;
        a.click();
        URL.revokeObjectURL(url);
    });

    lockBtn.addEventListener('click', () => {
        sessionStorage.removeItem(STORAGE_KEY);
        tokenInput.value = '';
        state.data = null;
        statsView.hidden = true;
        authCard.hidden = false;
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const t = tokenInput.value.trim();
        if (t) loadStats(t);
    });

    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) loadStats(saved, true);
})();
