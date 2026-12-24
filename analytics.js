/* Analytics Studio — Strict-CSP SVG Charts, Slicers & CSV Export */
(() => {
    'use strict';

    const API_BASE = 'https://analytics.chinmaydhok.com';
    const STORAGE_KEY = 'cd_analytics_token';
    const SVG_NS = 'http://www.w3.org/2000/svg';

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

    const listPages = document.getElementById('list-pages');
    const listCountries = document.getElementById('list-countries');
    const listDevices = document.getElementById('list-devices');
    const listReferrers = document.getElementById('list-referrers');
    const chipPages = document.getElementById('chip-pages');
    const chipCountries = document.getElementById('chip-countries');
    const chipDevices = document.getElementById('chip-devices');
    const chipReferrers = document.getElementById('chip-referrers');

    const TYPE_META = {
        pageview: { label: 'Page Views', color: '#60a5fa' },
        resume_download: { label: 'Resume', color: '#34d399' },
        project_click: { label: 'Projects', color: '#c084fc' },
        secbot_patch: { label: 'SecBot', color: '#fbbf24' }
    };

    const renderKpis = (data) => {
        kpiGrid.textContent = '';
        const byType = Object.fromEntries((data.by_type || []).map((r) => [r.event_type, r.count]));
        const items = [
            { label: 'Filtered Events', value: data.total_events || 0, sub: `Last ${data.days} days`, color: '#60a5fa' },
            { label: 'Page Views', value: byType.pageview || 0, sub: 'All visits', color: '#38bdf8' },
            { label: 'Resume Downloads', value: byType.resume_download || 0, sub: 'PDF clicks', color: '#34d399' },
            { label: 'Project Clicks', value: byType.project_click || 0, sub: 'Repo / Live links', color: '#c084fc' }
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
            trendChart.appendChild(el('p', 'dash-empty', 'No trend data for the current filters yet. Visit chinmaydhok.com to record your first live event.'));
            return;
        }
        const W = 560;
        const H = 190;
        const padL = 32;
        const padB = 26;
        const padT = 12;
        const maxVal = Math.max(1, ...daily.map((d) => d.count));
        const plotW = W - padL - 10;
        const plotH = H - padT - padB;
        const barW = Math.max(8, Math.min(36, (plotW / daily.length) * 0.68));
        const step = plotW / daily.length;

        const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'dash-trend-svg', role: 'img', 'aria-label': 'Daily activity bar chart' });
        const defs = svgEl('defs');
        const grad = svgEl('linearGradient', { id: 'trendGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
        grad.append(
            svgEl('stop', { offset: '0%', 'stop-color': '#60a5fa' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#34d399', 'stop-opacity': '0.7' })
        );
        defs.appendChild(grad);
        svg.appendChild(defs);

        // Baseline & mid guide
        [0, 0.5, 1].forEach((f) => {
            const y = padT + plotH - f * plotH;
            svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - 10, y2: y, stroke: 'rgba(148,163,184,0.18)', 'stroke-dasharray': f === 0 ? '' : '3 4' }));
            const lbl = svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', fill: '#94a3b8', 'font-size': '10' });
            lbl.textContent = String(Math.round(maxVal * f));
            svg.appendChild(lbl);
        });

        daily.forEach((d, i) => {
            const h = Math.max(3, (d.count / maxVal) * plotH);
            const x = padL + i * step + (step - barW) / 2;
            const y = padT + plotH - h;
            const rect = svgEl('rect', { x, y, width: barW, height: h, rx: '4', fill: 'url(#trendGrad)' });
            const title = svgEl('title');
            title.textContent = `${d.day}: ${d.count} event${d.count === 1 ? '' : 's'}`;
            rect.appendChild(title);
            svg.appendChild(rect);

            if (daily.length <= 12 || i === 0 || i === daily.length - 1 || i % Math.ceil(daily.length / 6) === 0) {
                const t = svgEl('text', { x: x + barW / 2, y: H - 6, 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': '9.5' });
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

        svg.appendChild(svgEl('circle', { cx: 60, cy: 60, r, fill: 'none', stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 16 }));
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

        const centerNum = svgEl('text', { x: 60, y: 58, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': '18', 'font-weight': '800' });
        centerNum.textContent = String(total);
        const centerSub = svgEl('text', { x: 60, y: 73, 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': '9' });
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
        const filtered = q
            ? (rows || []).filter((r) => String(r[keyName] || '').toLowerCase().includes(q))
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
            meta.append(el('span', 'dash-bar-name', row[keyName] || 'unknown'), el('span', 'dash-bar-val', `${row.count} (${pct}%)`));
            const track = el('div', 'dash-bar-track');
            const fill = el('div', 'dash-bar-fill');
            fill.style.width = `${widthPct}%`;
            track.appendChild(fill);
            item.append(meta, track);
            container.appendChild(item);
        });
    };

    const syncCountryDropdown = (countries) => {
        const current = state.country;
        countrySelect.textContent = '';
        const allOpt = el('option', '', 'All countries');
        allOpt.value = '';
        countrySelect.appendChild(allOpt);
        (countries || []).forEach((code) => {
            const opt = el('option', '', code);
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
        renderBars(listPages, chipPages, state.data.top_pages, 'path');
        renderBars(listCountries, chipCountries, state.data.countries, 'country');
        renderBars(listDevices, chipDevices, state.data.devices, 'device');
        renderBars(listReferrers, chipReferrers, state.data.referrers, 'referrer_host');
        syncCountryDropdown(state.data.all_countries);
    };

    const loadStats = async (token) => {
        authError.hidden = true;
        const params = new URLSearchParams({ days: state.days });
        if (state.eventType) params.set('event_type', state.eventType);
        if (state.device) params.set('device', state.device);
        if (state.country) params.set('country', state.country);

        try {
            const res = await fetch(`${API_BASE}/stats?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.status === 401) {
                sessionStorage.removeItem(STORAGE_KEY);
                authCard.hidden = false;
                statsView.hidden = true;
                authError.textContent = 'Invalid admin token.';
                authError.hidden = false;
                return;
            }
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            state.data = await res.json();
            sessionStorage.setItem(STORAGE_KEY, token);
            authCard.hidden = true;
            statsView.hidden = false;
            renderAll();
        } catch (err) {
            authError.textContent = `Could not reach analytics API (${err.message}).`;
            authError.hidden = false;
        }
    };

    const reloadIfUnlocked = () => {
        const t = sessionStorage.getItem(STORAGE_KEY);
        if (t) loadStats(t);
    };

    // Wire pill slicers
    document.querySelectorAll('#range-pills .dash-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#range-pills .dash-pill').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            state.days = btn.getAttribute('data-days') || '30';
            reloadIfUnlocked();
        });
    });

    document.querySelectorAll('#type-pills .dash-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#type-pills .dash-pill').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            state.eventType = btn.getAttribute('data-type') || '';
            reloadIfUnlocked();
        });
    });

    document.querySelectorAll('#device-pills .dash-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#device-pills .dash-pill').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            state.device = btn.getAttribute('data-device') || '';
            reloadIfUnlocked();
        });
    });

    countrySelect.addEventListener('change', () => {
        state.country = countrySelect.value || '';
        reloadIfUnlocked();
    });

    searchInput.addEventListener('input', () => {
        state.search = searchInput.value || '';
        renderAll();
    });

    refreshBtn.addEventListener('click', reloadIfUnlocked);

    exportBtn.addEventListener('click', () => {
        if (!state.data) return;
        const rows = [['section', 'label', 'count']];
        (state.data.top_pages || []).forEach((r) => rows.push(['page', r.path, r.count]));
        (state.data.countries || []).forEach((r) => rows.push(['country', r.country, r.count]));
        (state.data.devices || []).forEach((r) => rows.push(['device', r.device, r.count]));
        (state.data.referrers || []).forEach((r) => rows.push(['referrer', r.referrer_host, r.count]));
        (state.data.daily || []).forEach((r) => rows.push(['daily', r.day, r.count]));
        const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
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
    if (saved) loadStats(saved);
})();
