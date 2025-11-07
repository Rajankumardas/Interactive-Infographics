// DOM Elements
const tooltip = document.getElementById('tooltip');
const regions = document.querySelectorAll('.region');
const animateBtn = document.getElementById('animateChartBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const canvas = document.getElementById('growthChart');
const ctx = canvas.getContext('2d');

// Data for Growth Chart
const years = [2000, 2005, 2010, 2015, 2020, 2024];
const usersInBillions = [0.4, 1.0, 2.0, 3.2, 4.7, 5.3];

// Initialize Chart
function drawChart(animated = false) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;
    const chartHeight = height - 2 * padding;
    const chartWidth = width - 2 * padding;

    // Normalize data
    const maxUsers = Math.max(...usersInBillions);
    const scaleY = chartHeight / maxUsers;
    const scaleX = chartWidth / (years.length - 1);

    // Draw axes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    years.forEach((year, i) => {
        const x = padding + i * scaleX;
        ctx.fillText(year, x - 10, height - padding + 20);
    });

    usersInBillions.forEach((val, i) => {
        const y = height - padding - val * scaleY;
        ctx.fillText(`${val}B`, padding - 40, y + 5);
    });

    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#0d6efd';
    ctx.lineWidth = 3;
    ctx.setLineDash([]);

    if (animated) {
        let index = 0;
        const interval = setInterval(() => {
            if (index >= years.length) {
                clearInterval(interval);
                return;
            }

            const x = padding + index * scaleX;
            const y = height - padding - usersInBillions[index] * scaleY;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
                ctx.stroke();
            }

            // Draw point
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#0d6efd';
            ctx.fill();
            ctx.closePath();

            index++;
        }, 500);
    } else {
        years.forEach((year, i) => {
            const x = padding + i * scaleX;
            const y = height - padding - usersInBillions[i] * scaleY;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

            // Draw point
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#0d6efd';
            ctx.fill();
            ctx.closePath();
        });

        ctx.stroke();
    }
}

// Tooltips for Regions
regions.forEach(region => {
    region.addEventListener('mousemove', (e) => {
        const rect = region.getBoundingClientRect();
        const regionName = region.dataset.region;
        const penetration = region.dataset.penetration;
        const population = region.dataset.population;
        const users = region.dataset.users;

        tooltip.innerHTML = `
            <strong>${regionName}</strong><br>
            Internet Penetration: ${penetration}%<br>
            Population: ${population}<br>
            Internet Users: ${users}
        `;
        tooltip.style.opacity = 1;
        tooltip.style.left = (e.pageX + 10) + 'px';
        tooltip.style.top = (e.pageY - 10) + 'px';
    });

    region.addEventListener('mouseleave', () => {
        tooltip.style.opacity = 0;
    });
});

// Animate Chart Button
animateBtn.addEventListener('click', () => {
    drawChart(true);
});

// Dark Mode Toggle
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Initialize Pie Charts
document.querySelectorAll('.pie').forEach(pie => {
    const percent = pie.dataset.percent;
    pie.style.background = `conic-gradient(var(--accent) 0% ${percent}%, transparent ${percent}% 100%)`;
});

// Initial Draw
window.addEventListener('load', () => {
    drawChart();
});

// Responsive Canvas
window.addEventListener('resize', () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = 400;
    drawChart();
});