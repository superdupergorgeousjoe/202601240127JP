// Common Tooltip Configuration for Multiline Labels
const commonTooltipOptions = {
    callbacks: {
        title: function(tooltipItems) {
            const item = tooltipItems[0];
            let label = item.chart.data.labels[item.dataIndex];
            if (Array.isArray(label)) {
                return label.join(' ');
            } else {
                return label;
            }
        }
    }
};

// Utility to wrap text
function wrapLabel(str, maxChars) {
    if (str.length <= maxChars) return str;
    const words = str.split(' ');
    const lines = [];
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
        if (currentLine.length + 1 + words[i].length <= maxChars) {
            currentLine += ' ' + words[i];
        } else {
            lines.push(currentLine);
            currentLine = words[i];
        }
    }
    lines.push(currentLine);
    return lines;
}

// 1. Hotel Ratings Chart (Horizontal Bar)
const ctxHotel = document.getElementById('hotelChart').getContext('2d');
new Chart(ctxHotel, {
    type: 'bar',
    data: {
        labels: ['미야코 호텔(후쿠오카)', '시로야마 호텔(가고시마)', '더 블라썸(후쿠오카)', '힐튼(나가사키)', '도미인 프리미엄(후쿠오카)', '솔라리아(가고시마)'],
        datasets: [{
            label: '고객 평점 (10점 만점)',
            data: [9.4, 9.3, 9.2, 9.2, 9.1, 9.1],
            backgroundColor: [
                '#2563EB', // Blue
                '#F59E0B', // Amber
                '#2563EB',
                '#14B8A6', // Teal
                '#2563EB',
                '#F59E0B'
            ],
            borderWidth: 0,
            borderRadius: 4
        }]
    },
    options: {
        indexAxis: 'y', // Horizontal bar
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                beginAtZero: false,
                min: 8.5,
                max: 10,
                grid: { display: false }
            },
            y: {
                grid: { display: false }
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    title: commonTooltipOptions.callbacks.title
                }
            }
        }
    }
});

// 2. Travel Time Chart (Bar Chart for simpler comparison than Doughnut)
const ctxTravel = document.getElementById('travelTimeChart').getContext('2d');
new Chart(ctxTravel, {
    type: 'bar',
    data: {
        labels: wrapLabel('나가사키→후쿠오카 후쿠오카→가고시마 가고시마→나가사키', 10), 
        labels: ['나가사키 ➔ 후쿠오카', '후쿠오카 ➔ 가고시마', '가고시마 ➔ 나가사키'],
        datasets: [{
            label: '소요 시간 (분)',
            data: [90, 96, 180],
            backgroundColor: ['#93C5FD', '#60A5FA', '#2563EB'],
            borderRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                title: { display: true, text: '분 (Minutes)' }
            },
            x: {
                grid: { display: false }
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    title: commonTooltipOptions.callbacks.title
                }
            }
        }
    }
});

// 3. Daily Balance Chart (Stacked Bar)
const ctxBalance = document.getElementById('dailyBalanceChart').getContext('2d');
new Chart(ctxBalance, {
    type: 'bar',
    data: {
        labels: ['Day 1 (후쿠오카)', 'Day 2 (가고시마)', 'Day 3 (나가사키)'],
        datasets: [
            {
                label: '이동 (Travel)',
                data: [1.5, 2, 3.5], // Estimated hours
                backgroundColor: '#94A3B8' // Gray
            },
            {
                label: '관광 (Sightseeing)',
                data: [4, 4.5, 2],
                backgroundColor: '#14B8A6' // Teal
            },
            {
                label: '식사/휴식 (Food/Rest)',
                data: [4, 4, 3],
                backgroundColor: '#F59E0B' // Amber
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: { stacked: true, grid: { display: false } },
            y: { 
                stacked: true, 
                beginAtZero: true,
                title: { display: true, text: '시간 (Hours)' }
            }
        },
        plugins: {
            tooltip: {
                callbacks: {
                    title: commonTooltipOptions.callbacks.title
                }
            }
        }
    }
});