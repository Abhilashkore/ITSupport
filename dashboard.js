// === IT SUPPORT COST OPTIMIZATION DASHBOARD ===
(function() {
    'use strict';

    // --- Chart.js Global Config ---
    Chart.defaults.color = '#71717a';
    Chart.defaults.borderColor = '#1e1e2e';
    Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
    Chart.defaults.font.size = 11;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
    Chart.defaults.animation.duration = 800;

    const COLORS = {
        indigo: '#6366f1', violet: '#8b5cf6', green: '#22c55e',
        red: '#ef4444', amber: '#f59e0b', cyan: '#06b6d4',
        pink: '#ec4899', slate: '#475569'
    };

    // --- Navigation ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');

    const titles = {
        overview: ['Executive Overview', 'IT Support Cost Optimization — Real-time Analytics'],
        cost: ['Cost Analysis', 'Breakdown by category, priority, and efficiency'],
        escalation: ['Escalation Insights', 'Flow analysis, unnecessary escalations, and trends'],
        resolution: ['Resolution Efficiency', 'SLA compliance, heatmaps, and before/after analysis'],
        clients: ['Client Segmentation', 'Investment analysis by client tier and revenue contribution'],
        simulator: ['What-If Simulator', 'Model the impact of operational changes in real-time']
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById('section-' + section).classList.add('active');
            pageTitle.textContent = titles[section][0];
            pageSubtitle.textContent = titles[section][1];
        });
    });

    // --- Date Range ---
    document.querySelectorAll('.range-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // --- Alerts Panel ---
    document.getElementById('alertBtn').addEventListener('click', () => {
        document.getElementById('alertPanel').classList.toggle('open');
    });
    document.getElementById('alertClose').addEventListener('click', () => {
        document.getElementById('alertPanel').classList.remove('open');
    });

    // --- Sparklines ---
    function sparkline(id, data, color) {
        const ctx = document.getElementById(id);
        if (!ctx) return;
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.map((_, i) => i),
                datasets: [{
                    data: data,
                    borderColor: color,
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    backgroundColor: color + '15',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: { x: { display: false }, y: { display: false } },
                animation: { duration: 1200 }
            }
        });
    }

    sparkline('sparkCost', [4.1, 4.0, 3.95, 4.2, 4.05, 3.92, 3.88, 3.85, 3.90, 3.82, 3.78, 3.82], COLORS.green);
    sparkline('sparkResolution', [5.1, 4.9, 4.8, 4.7, 4.6, 4.5, 4.4, 4.5, 4.3, 4.2, 4.15, 4.2], COLORS.indigo);
    sparkline('sparkCsat', [3.6, 3.65, 3.7, 3.72, 3.75, 3.78, 3.81, 3.84, 3.88, 3.91, 3.93, 3.94], COLORS.violet);
    sparkline('sparkEscalation', [19, 18.5, 18, 17.8, 17.3, 16.5, 15.8, 15.2, 14.8, 14.5, 14.3, 14.2], COLORS.green);
    sparkline('sparkUtil', [78, 76, 75, 74, 73, 72, 71, 72, 73, 74, 73, 73], COLORS.amber);

    // --- Cost Trend Chart ---
    const costCtx = document.getElementById('costTrendChart');
    if (costCtx) {
        new Chart(costCtx, {
            type: 'bar',
            data: {
                labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May*'],
                datasets: [
                    { label: 'Hardware', data: [1.4, 1.3, 1.5, 1.6, 1.5, 1.4, 1.55, 1.6], backgroundColor: COLORS.red + 'cc' },
                    { label: 'Software', data: [0.9, 0.85, 0.9, 0.88, 0.82, 0.8, 0.78, 0.75], backgroundColor: COLORS.indigo + 'cc' },
                    { label: 'Networking', data: [0.7, 0.72, 0.68, 0.65, 0.63, 0.6, 0.58, 0.55], backgroundColor: COLORS.cyan + 'cc' },
                    { label: 'Access', data: [0.6, 0.58, 0.55, 0.52, 0.5, 0.48, 0.45, 0.42], backgroundColor: COLORS.violet + 'cc' },
                    { label: 'Other', data: [0.5, 0.52, 0.48, 0.45, 0.47, 0.45, 0.44, 0.5], backgroundColor: COLORS.slate + 'cc' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { stacked: true, grid: { display: false } },
                    y: { stacked: true, ticks: { callback: v => '$' + v + 'M' }, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- Opportunities List ---
    const opps = [
        { name: 'Automate Password Resets', desc: '127K tickets/yr, 94% scripted resolution', savings: '$2.3M' },
        { name: 'Escalation Prevention System', desc: 'ML model intercepts 60% of unnecessary escalations', savings: '$2.1M' },
        { name: 'Shift Rebalancing', desc: 'Night shift 52% utilization — reduce by 30%', savings: '$1.6M' },
        { name: 'Skill-Based Routing', desc: '3× variance in category-specific resolution time', savings: '$1.4M' },
        { name: 'FAQ Chatbot', desc: '18% of tickets match top-50 known solutions', savings: '$1.1M' }
    ];

    const oppList = document.getElementById('opportunitiesList');
    if (oppList) {
        opps.forEach((o, i) => {
            oppList.innerHTML += `<div class="opp-item"><div class="opp-rank">${i + 1}</div><div class="opp-info"><div class="opp-name">${o.name}</div><div class="opp-desc">${o.desc}</div></div><div class="opp-savings">${o.savings}</div></div>`;
        });
    }

    // --- Cost by Category (Donut) ---
    const catCtx = document.getElementById('costByCategoryChart');
    if (catCtx) {
        new Chart(catCtx, {
            type: 'doughnut',
            data: {
                labels: ['Hardware', 'Software', 'Networking', 'Access Provisioning', 'Email/Comms', 'Other'],
                datasets: [{
                    data: [31, 18, 15, 13, 11, 12],
                    backgroundColor: [COLORS.red, COLORS.indigo, COLORS.cyan, COLORS.violet, COLORS.pink, COLORS.slate],
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                cutout: '65%',
                plugins: {
                    legend: { position: 'right' },
                    tooltip: { callbacks: { label: c => c.label + ': ' + c.parsed + '% of total cost' } }
                }
            }
        });
    }

    // --- Cost per Ticket ---
    const cptCtx = document.getElementById('costPerTicketChart');
    if (cptCtx) {
        new Chart(cptCtx, {
            type: 'bar',
            data: {
                labels: ['Hardware', 'Software', 'Networking', 'Access', 'Email', 'Other'],
                datasets: [
                    { label: 'High', data: [187, 92, 134, 68, 54, 78], backgroundColor: COLORS.red + 'cc' },
                    { label: 'Medium', data: [98, 48, 62, 35, 28, 41], backgroundColor: COLORS.amber + 'cc' },
                    { label: 'Low', data: [42, 22, 28, 18, 14, 20], backgroundColor: COLORS.green + 'cc' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { grid: { display: false } },
                    y: { ticks: { callback: v => '$' + v }, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- Cost Efficiency ---
    const ceCtx = document.getElementById('costEfficiencyChart');
    if (ceCtx) {
        new Chart(ceCtx, {
            type: 'bar',
            data: {
                labels: ['Hardware', 'Software Install', 'Networking', 'Access Provisioning', 'Email Config', 'Password Reset'],
                datasets: [{
                    label: 'Cost Efficiency Ratio',
                    data: [1.42, 1.18, 0.95, 1.31, 0.87, 1.55],
                    backgroundColor: [1.42, 1.18, 0.95, 1.31, 0.87, 1.55].map(v => v > 1 ? COLORS.red + '99' : COLORS.green + '99'),
                    borderColor: [1.42, 1.18, 0.95, 1.31, 0.87, 1.55].map(v => v > 1 ? COLORS.red : COLORS.green),
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: c => 'Ratio: ' + c.parsed.x.toFixed(2) + (c.parsed.x > 1 ? ' (over budget)' : ' (under budget)') } }
                },
                scales: {
                    x: { grid: { color: '#1e1e2e' } },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // --- Escalation by Category ---
    const escCtx = document.getElementById('escalationByCatChart');
    if (escCtx) {
        new Chart(escCtx, {
            type: 'bar',
            data: {
                labels: ['Access Prov.', 'Networking', 'Hardware', 'Software', 'Email', 'Other'],
                datasets: [
                    { label: 'Necessary', data: [8, 12, 14, 6, 4, 5], backgroundColor: COLORS.indigo + 'cc' },
                    { label: 'Unnecessary', data: [11, 8, 5, 4, 3, 2], backgroundColor: COLORS.red + '88' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { stacked: true, grid: { display: false } },
                    y: { stacked: true, ticks: { callback: v => v + '%' }, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- Resolution Heatmap ---
    const heatmap = document.getElementById('resolutionHeatmap');
    if (heatmap) {
        const categories = ['Hardware', 'Software Install', 'Networking', 'Access Prov.', 'Email Config', 'Password Reset'];
        const priorities = ['High', 'Medium', 'Low'];
        const data = [
            [6.2, 4.8, 2.1], [3.8, 5.2, 1.8], [4.5, 3.2, 1.5],
            [2.8, 3.8, 1.2], [1.9, 2.4, 0.8], [0.8, 1.2, 0.4]
        ];
        const sla = [[8, 6, 4], [6, 5, 3], [6, 5, 3], [4, 3, 2], [3, 2, 1.5], [1, 1, 0.5]];

        let html = '<div class="heatmap-header">';
        priorities.forEach(p => html += `<span>${p}</span>`);
        html += '</div>';

        categories.forEach((cat, i) => {
            html += `<div class="heatmap-row"><div class="heatmap-label">${cat}</div>`;
            priorities.forEach((_, j) => {
                const ratio = data[i][j] / sla[i][j];
                const bg = ratio > 1 ? `rgba(239,68,68,${Math.min(ratio - 0.5, 1) * 0.8})` :
                           ratio > 0.8 ? `rgba(245,158,11,${ratio * 0.6})` :
                           `rgba(34,197,94,${(1 - ratio) * 0.5 + 0.2})`;
                html += `<div class="heatmap-cell" style="background:${bg}" title="${cat} / ${priorities[j]}: ${data[i][j]}h (SLA: ${sla[i][j]}h)">${data[i][j]}h</div>`;
            });
            html += '</div>';
        });
        heatmap.innerHTML = html;
    }

    // --- SLA Compliance ---
    const slaCtx = document.getElementById('slaComplianceChart');
    if (slaCtx) {
        new Chart(slaCtx, {
            type: 'line',
            data: {
                labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May*'],
                datasets: [
                    { label: 'High', data: [92, 93, 91, 94, 95, 96, 96, 97], borderColor: COLORS.red, borderWidth: 2, pointRadius: 3, tension: 0.3 },
                    { label: 'Medium', data: [54, 55, 53, 56, 57, 58, 59, 59], borderColor: COLORS.amber, borderWidth: 2, pointRadius: 3, tension: 0.3 },
                    { label: 'Low', data: [88, 89, 90, 91, 92, 93, 93, 94], borderColor: COLORS.green, borderWidth: 2, pointRadius: 3, tension: 0.3 },
                    { label: 'Target', data: [85, 85, 85, 85, 85, 85, 85, 85], borderColor: '#fff3', borderWidth: 1, borderDash: [5, 5], pointRadius: 0 }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { grid: { display: false } },
                    y: { min: 40, max: 100, ticks: { callback: v => v + '%' }, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- Client Segment Chart ---
    const csCtx = document.getElementById('clientSegmentChart');
    if (csCtx) {
        new Chart(csCtx, {
            type: 'bar',
            data: {
                labels: ['Enterprise', 'Medium', 'Small'],
                datasets: [
                    { label: '% of Volume', data: [22, 39, 39], backgroundColor: COLORS.indigo + '99' },
                    { label: '% of Cost', data: [44, 34, 22], backgroundColor: COLORS.red + '99' },
                    { label: '% of Revenue', data: [68, 24, 8], backgroundColor: COLORS.green + '99' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { grid: { display: false } },
                    y: { ticks: { callback: v => v + '%' }, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- CSAT by Tier ---
    const csatCtx = document.getElementById('csatByTierChart');
    if (csatCtx) {
        new Chart(csatCtx, {
            type: 'bar',
            data: {
                labels: ['Enterprise', 'Medium', 'Small'],
                datasets: [
                    { label: 'Current CSAT', data: [4.1, 3.9, 3.7], backgroundColor: [COLORS.indigo, COLORS.amber, COLORS.slate], borderRadius: 6 },
                    { label: 'Target', data: [4.2, 4.2, 4.2], backgroundColor: 'transparent', borderColor: COLORS.green, borderWidth: 2, borderDash: [4, 4], type: 'line', pointRadius: 6, pointStyle: 'dash' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    x: { grid: { display: false } },
                    y: { min: 3, max: 5, grid: { color: '#1e1e2e' } }
                }
            }
        });
    }

    // --- What-If Simulator ---
    const sliders = {
        automate: document.getElementById('simAutomate'),
        engineers: document.getElementById('simEngineers'),
        escalation: document.getElementById('simEscalation'),
        fastTrack: document.getElementById('simFastTrack')
    };

    let simChart = null;

    function updateSimulator() {
        const a = parseInt(sliders.automate.value);
        const e = parseInt(sliders.engineers.value);
        const esc = parseInt(sliders.escalation.value);
        const ft = parseInt(sliders.fastTrack.value);

        document.getElementById('simAutomateVal').textContent = a + '%';
        document.getElementById('simEngineersVal').textContent = e;
        document.getElementById('simEscalationVal').textContent = esc + '%';
        document.getElementById('simFastTrackVal').textContent = ft + '%';

        // Elasticity-based projections
        const savingsAuto = a * 0.01 * 2300000;
        const savingsEng = e * -95000; // Adding engineers costs money
        const savingsEsc = esc * 0.01 * 4560000;
        const savingsFT = ft * 0.01 * -50000; // Fast-track has minor cost
        const totalSavings = savingsAuto + savingsEng + savingsEsc + savingsFT;

        const resTimeChange = (a * -0.003 + e * -0.08 + esc * -0.015) ;
        const csatChange = (a * 0.001 + esc * 0.004 + ft * 0.003);
        const utilChange = (a * -0.08 + e * -1.5 + esc * 0.1);

        document.getElementById('simSavings').textContent = totalSavings >= 0 ? '$' + (totalSavings / 1000000).toFixed(2) + 'M' : '-$' + (Math.abs(totalSavings) / 1000000).toFixed(2) + 'M';
        document.getElementById('simSavings').style.color = totalSavings >= 0 ? '#22c55e' : '#ef4444';
        document.getElementById('simResTime').textContent = resTimeChange.toFixed(2) + ' hrs';
        document.getElementById('simCSAT').textContent = (csatChange >= 0 ? '+' : '') + csatChange.toFixed(2);
        document.getElementById('simUtil').textContent = (utilChange >= 0 ? '+' : '') + utilChange.toFixed(1) + 'pp';

        // Update chart
        const simCtx = document.getElementById('simImpactChart');
        if (simCtx) {
            if (simChart) simChart.destroy();
            simChart = new Chart(simCtx, {
                type: 'bar',
                data: {
                    labels: ['Password Auto.', 'L2 Staffing', 'Esc. Prevention', 'Fast-Track'],
                    datasets: [{
                        label: 'Annual Impact ($)',
                        data: [savingsAuto / 1000000, savingsEng / 1000000, savingsEsc / 1000000, savingsFT / 1000000],
                        backgroundColor: [savingsAuto, savingsEng, savingsEsc, savingsFT].map(v => v >= 0 ? COLORS.green + '99' : COLORS.red + '99'),
                        borderColor: [savingsAuto, savingsEng, savingsEsc, savingsFT].map(v => v >= 0 ? COLORS.green : COLORS.red),
                        borderWidth: 1, borderRadius: 4
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { grid: { display: false } },
                        y: { ticks: { callback: v => '$' + v.toFixed(1) + 'M' }, grid: { color: '#1e1e2e' } }
                    }
                }
            });
        }
    }

    Object.values(sliders).forEach(s => {
        if (s) s.addEventListener('input', updateSimulator);
    });
    updateSimulator();

    // --- Live Time ---
    setInterval(() => {
        const el = document.getElementById('updateTime');
        if (el) el.textContent = 'Updated ' + new Date().toLocaleTimeString();
    }, 30000);

})();
