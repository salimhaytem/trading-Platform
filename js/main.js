// ===================================
// NAVIGATION
// ===================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth scroll and active link
navLinkItems.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Update active link
        navLinkItems.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
        
        // Close mobile menu
        navLinks.classList.remove('active');
    });
});

// ===================================
// STATS COUNTER ANIMATION
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
}

// Trigger counter animation when in viewport
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================================
// HERO CHART
// ===================================
function createHeroChart() {
    const ctx = document.getElementById('heroChart');
    if (!ctx) return;
    
    // Generate realistic trading data
    const generateTradingData = (points = 50) => {
        const data = [];
        let value = 45000 + Math.random() * 5000;
        
        for (let i = 0; i < points; i++) {
            value += (Math.random() - 0.48) * 500;
            value = Math.max(43000, Math.min(52000, value));
            data.push(value);
        }
        return data;
    };
    
    const data = generateTradingData();
    const labels = Array.from({length: data.length}, (_, i) => '');
    
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.01)');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                borderColor: '#6366f1',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#6366f1',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    borderColor: '#334155',
                    borderWidth: 1,
                    titleColor: '#fff',
                    bodyColor: '#94a3b8',
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: false
                },
                y: {
                    display: false
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// ===================================
// MARKET LIST
// ===================================
function createMarketList() {
    const marketList = document.getElementById('marketList');
    if (!marketList) return;
    
    const markets = [
        { symbol: 'BTC/USD', name: 'Bitcoin', price: 64328.50, change: 2.45 },
        { symbol: 'EUR/USD', name: 'Euro Dollar', price: 1.0852, change: -0.32 },
        { symbol: 'GBP/USD', name: 'Pound Dollar', price: 1.2641, change: 1.15 },
        { symbol: 'AAPL', name: 'Apple Inc.', price: 178.32, change: 1.87 },
        { symbol: 'GOLD', name: 'Or', price: 2045.30, change: 0.56 },
        { symbol: 'OIL', name: 'Pétrole Brent', price: 82.45, change: -1.23 }
    ];
    
    marketList.innerHTML = markets.map(market => {
        const changeClass = market.change >= 0 ? 'positive' : 'negative';
        const changeIcon = market.change >= 0 ? '▲' : '▼';
        const changeSign = market.change >= 0 ? '+' : '';
        
        return `
            <div class="market-item">
                <div class="market-info">
                    <h4>${market.symbol}</h4>
                    <p>${market.name}</p>
                </div>
                <div class="market-price">
                    <span class="price">$${market.price.toFixed(2)}</span>
                    <span class="change ${changeClass}">
                        ${changeIcon} ${changeSign}${market.change.toFixed(2)}%
                    </span>
                </div>
            </div>
        `;
    }).join('');
    
    // Simulate real-time updates
    setInterval(() => {
        const items = marketList.querySelectorAll('.market-item');
        items.forEach((item, index) => {
            const priceElement = item.querySelector('.price');
            const changeElement = item.querySelector('.change');
            const currentPrice = parseFloat(priceElement.textContent.replace('$', ''));
            
            // Random price change
            const change = (Math.random() - 0.5) * (currentPrice * 0.002);
            const newPrice = currentPrice + change;
            const percentChange = ((change / currentPrice) * 100).toFixed(2);
            
            priceElement.textContent = '$' + newPrice.toFixed(2);
            
            const isPositive = change >= 0;
            changeElement.className = 'change ' + (isPositive ? 'positive' : 'negative');
            changeElement.innerHTML = `${isPositive ? '▲' : '▼'} ${isPositive ? '+' : ''}${percentChange}%`;
            
            // Flash animation
            item.style.backgroundColor = isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
            setTimeout(() => {
                item.style.backgroundColor = '';
            }, 300);
        });
    }, 3000);
}

// ===================================
// TRADING CHART
// ===================================
function createTradingChart() {
    const ctx = document.getElementById('tradingChart');
    if (!ctx) return;
    
    // Generate candlestick-like data
    const generateCandleData = (points = 50) => {
        const data = [];
        let value = 1.0850;
        
        for (let i = 0; i < points; i++) {
            const change = (Math.random() - 0.5) * 0.005;
            value += change;
            data.push(value);
        }
        return data;
    };
    
    let currentData = generateCandleData();
    let currentTimeframe = '1m';
    let chart;
    
    const createChart = (data) => {
        const labels = Array.from({length: data.length}, (_, i) => '');
        
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
        gradient.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
        
        if (chart) {
            chart.destroy();
        }
        
        chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    borderColor: '#10b981',
                    backgroundColor: gradient,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.3,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    pointHoverBackgroundColor: '#10b981',
                    pointHoverBorderColor: '#fff',
                    pointHoverBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        borderColor: '#334155',
                        borderWidth: 1,
                        titleColor: '#fff',
                        bodyColor: '#94a3b8',
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y.toFixed(4);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(51, 65, 85, 0.3)',
                            drawBorder: false
                        },
                        ticks: {
                            display: false
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(51, 65, 85, 0.3)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: function(value) {
                                return value.toFixed(4);
                            }
                        },
                        position: 'right'
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    };
    
    createChart(currentData);
    
    // Timeframe selector
    const timeframeButtons = document.querySelectorAll('.timeframe-btn');
    timeframeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            timeframeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentTimeframe = btn.getAttribute('data-timeframe');
            const points = currentTimeframe === '1m' ? 50 : currentTimeframe === '5m' ? 40 : currentTimeframe === '1h' ? 30 : 20;
            currentData = generateCandleData(points);
            createChart(currentData);
        });
    });
    
    // Simulate real-time updates
    setInterval(() => {
        const lastValue = currentData[currentData.length - 1];
        const change = (Math.random() - 0.5) * 0.002;
        const newValue = lastValue + change;
        
        currentData.push(newValue);
        currentData.shift();
        
        chart.data.datasets[0].data = currentData;
        chart.update('none');
    }, 2000);
}

// ===================================
// CONTACT FORM
// ===================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Message Envoyé!';
            btn.style.background = 'var(--gradient-2)';
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observeElements = () => {
    const elements = document.querySelectorAll('.service-card, .feature-item, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    createHeroChart();
    createMarketList();
    createTradingChart();
    observeElements();
    
    // Add scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('#services').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

// ===================================
// PERFORMANCE OPTIMIZATIONS
// ===================================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// UTILITY FUNCTIONS
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const handleScroll = debounce(() => {
    // Update active navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, 100);

window.addEventListener('scroll', handleScroll);

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🚀 TradePro - Plateforme de Trading', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cDéveloppé avec passion pour offrir la meilleure expérience de trading', 'color: #94a3b8; font-size: 12px;');