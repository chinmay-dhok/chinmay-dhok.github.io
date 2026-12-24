/* Private cookie-free analytics dashboard (strict CSP safe, zero hardcoded secrets) */
(() => {
    'use strict';

    const API_BASE = 'https://analytics.chinmaydhok.com';
    const STORAGE_KEY = 'cd_analytics_token';

    const authCard = document.getElementById('auth-card');
    const authForm = document.getElementById('analytics-auth-form');
    const tokenInput = document.getElementById('admin-token-input');
    const authError = document.getElementById('auth-error');
    const statsView = document.getElementById('stats-view');
    const daysSelect = document.getElementById('days-select');
    const rangeLabel = document.getElementById('range-label');
    const refreshBtn = document.getElementById('refresh-btn');
    const lockBtn = document.getElementById('lock-btn');

    const kpiGrid = document.getElementById('kpi-grid');
    const listPages = document.getElementById('list-pages');
    const listCountries = document.getElementById('list-countries');
    const listDevices = document.getElementById('list-devices');
    const listReferrers = document.getElementById('list-referrers');

    const renderList = (container, rows, keyName) => {
        container.textContent = '';
        if (!rows || !rows.length) {
            const p = document.createElement('p');
            p.textContent = 'No events recorded yet.';
            container.appendChild(p);
            return;
        }
        const ul = document.createElement('ul');
        ul.style.listStyle = 'none';
        ul.style.padding = '0';
        ul.style.margin = '0';
        rows.forEach((row) => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.padding = '0.45rem 0';
            li.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
            const label = document.createElement('span');
            label.textContent = row[keyName] || 'unknown';
            const count = document.createElement('strong');
            count.textContent = String(row.count);
            li.append(label, count);
            ul.appendChild(li);
        });
        container.appendChild(ul);
    };

    const renderKpis = (data) => {
        kpiGrid.textContent = '';
        kpiGrid.style.display = 'grid';
        kpiGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(150px, 1fr))';
        kpiGrid.style.gap = '0.8rem';
        kpiGrid.style.marginTop = '1rem';

        const byType = Object.fromEntries((data.by_type || []).map((r) => [r.event_type, r.count]));
        const items = [
            { label: 'Total Events', value: data.total_events || 0 },
            { label: 'Page Views', value: byType.pageview || 0 },
            { label: 'Resume Downloads', value: byType.resume_download || 0 },
            { label: 'Project Clicks', value: byType.project_click || 0 }
        ];
        items.forEach((it) => {
            const box = document.createElement('div');
            box.style.padding = '0.9rem';
            box.style.borderRadius = '12px';
            box.style.border = '1px solid rgba(255,255,255,0.12)';
            box.style.background = 'rgba(255,255,255,0.03)';
            const v = document.createElement('div');
            v.style.fontSize = '1.6rem';
            v.style.fontWeight = '700';
            v.textContent = String(it.value);
            const l = document.createElement('div');
            l.style.fontSize = '0.82rem';
            l.style.opacity = '0.8';
            l.textContent = it.label;
            box.append(v, l);
            kpiGrid.appendChild(box);
        });
    };

    const loadStats = async (token) => {
        const days = daysSelect.value || '30';
        authError.hidden = true;
        try {
            const res = await fetch(`${API_BASE}/stats?days=${encodeURIComponent(days)}`, {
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
            const data = await res.json();
            sessionStorage.setItem(STORAGE_KEY, token);
            authCard.hidden = true;
            statsView.hidden = false;
            rangeLabel.textContent = `Last ${data.days} days`;
            renderKpis(data);
            renderList(listPages, data.top_pages, 'path');
            renderList(listCountries, data.countries, 'country');
            renderList(listDevices, data.devices, 'device');
            renderList(listReferrers, data.referrers, 'referrer_host');
        } catch (err) {
            authError.textContent = `Could not reach analytics API (${err.message}).`;
            authError.hidden = false;
        }
    };

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const t = tokenInput.value.trim();
        if (t) loadStats(t);
    });

    daysSelect.addEventListener('change', () => {
        const t = sessionStorage.getItem(STORAGE_KEY);
        if (t) loadStats(t);
    });

    refreshBtn.addEventListener('click', () => {
        const t = sessionStorage.getItem(STORAGE_KEY);
        if (t) loadStats(t);
    });

    lockBtn.addEventListener('click', () => {
        sessionStorage.removeItem(STORAGE_KEY);
        tokenInput.value = '';
        statsView.hidden = true;
        authCard.hidden = false;
    });

    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) loadStats(saved);
})();
