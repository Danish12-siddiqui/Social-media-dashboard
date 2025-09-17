// Ultra-Lightweight JavaScript - Zero Dependencies, Maximum Performance

(function() {
    'use strict';

    // Performance tracking
    const perf = window.performance;
    const startTime = perf.now();

    // Cache DOM elements for better performance
    const elements = {};
    const cache = (id) => elements[id] || (elements[id] = document.getElementById(id));

    // Utility functions - optimized for size and speed
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);
    const show = (el) => el.style.display = 'block';
    const hide = (el) => el.style.display = 'none';
    const toggle = (el) => el.style.display = el.style.display === 'none' ? 'block' : 'none';

    // Fast notification system
    function notify(message, type = 'success') {
        const container = cache('notifications');
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        container.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideIn 0.3s ease reverse';
                setTimeout(() => container.removeChild(notification), 300);
            }
        }, 3000);
    }

    // Enhanced loading state management
    function setLoading(isLoading, text = 'Loading...') {
        const loading = cache('loading');
        const loadingText = loading?.querySelector('.loading-text');
        const progressBar = cache('progressBar');

        if (isLoading) {
            show(loading);
            if (loadingText) loadingText.textContent = text;

            // Animate progress bar
            if (progressBar) {
                progressBar.style.width = '0%';
                setTimeout(() => progressBar.style.width = '30%', 100);
                setTimeout(() => progressBar.style.width = '60%', 300);
                setTimeout(() => progressBar.style.width = '90%', 500);
                setTimeout(() => progressBar.style.width = '100%', 700);
            }
        } else {
            // Complete progress bar
            if (progressBar) {
                progressBar.style.width = '100%';
                setTimeout(() => hide(loading), 200);
            } else {
                hide(loading);
            }
        }
    }

    // Page transition effect
    function pageTransition(callback) {
        const transition = cache('pageTransition');
        if (transition) {
            transition.classList.add('active');
            setTimeout(() => {
                if (callback) callback();
                transition.classList.remove('active');
                transition.classList.add('exit');
                setTimeout(() => transition.classList.remove('exit'), 500);
            }, 250);
        } else if (callback) {
            callback();
        }
    }

    // Enhanced section switching with transitions
    function showSection(sectionId) {
        pageTransition(() => {
            // Hide all sections
            ['hero', 'dashboard', 'features'].forEach(id => {
                hide(cache(id));
            });

            // Show requested section
            show(cache(sectionId));

            // Update URL without page reload
            if (history.pushState) {
                history.pushState(null, null, `#${sectionId}`);
            }
        });
    }

    // Dashboard functionality
    function initDashboard() {
        // Simulate real-time stats updates
        const stats = {
            likes: { element: cache('likes'), base: 12500 },
            followers: { element: cache('followers'), base: 8200 },
            posts: { element: cache('posts'), base: 156 },
            comments: { element: cache('comments'), base: 2100 }
        };

        // Update stats every 10 seconds
        setInterval(() => {
            Object.keys(stats).forEach(key => {
                const stat = stats[key];
                const increment = Math.floor(Math.random() * 10);
                stat.base += increment;

                // Format numbers efficiently
                const value = stat.base > 999 ?
                    (stat.base / 1000).toFixed(1) + 'K' :
                    stat.base.toString();

                stat.element.textContent = value;

                // Visual feedback
                stat.element.style.transform = 'scale(1.1)';
                setTimeout(() => stat.element.style.transform = 'scale(1)', 200);
            });
        }, 10000);

        // Action buttons
        $$('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.getAttribute('data-action');

                if (action === 'create') {
                    showCreatePostModal();
                } else if (action === 'schedule') {
                    showScheduleModal();
                } else if (action === 'analytics') {
                    showAnalyticsModal();
                } else if (action === 'settings') {
                    showSettingsModal();
                }
            });
        });

        // Activity items interaction
        $$('.activity-item').forEach(item => {
            item.addEventListener('click', () => {
                const platform = item.querySelector('.platform').textContent;
                const title = item.querySelector('strong').textContent;
                notify(`Opening "${title}" on ${platform}`);
            });
        });

        // Chart bars hover effect (lightweight)
        $$('.bar').forEach(bar => {
            bar.addEventListener('mouseenter', () => {
                const day = bar.textContent;
                const height = bar.style.height;
                notify(`${day}: ${height} engagement`, 'warning');
            });
        });
    }

    // Mobile menu functionality
    function initMobileMenu() {
        const menuBtn = cache('menuBtn');
        const navMenu = cache('navMenu');

        if (menuBtn && navMenu) {
            menuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                menuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
            });

            // Close menu when clicking links
            $$('.nav-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    menuBtn.textContent = '☰';
                });
            });
        }
    }

    // Navigation handling
    function initNavigation() {
        // Hero to dashboard
        const startBtn = cache('startBtn');
        const getStartedBtn = cache('getStartedBtn');

        // Both "Start Dashboard" and "Get Started" buttons
        [startBtn, getStartedBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    setLoading(true, 'Preparing dashboard...');
                    setTimeout(() => {
                        setLoading(false);
                        showSection('dashboard');
                        notify('Welcome to your dashboard! 🎉');
                    }, 1000);
                });
            }
        });

        // Learn More button
        $$('.btn-secondary').forEach(btn => {
            if (btn.textContent.includes('Learn More')) {
                btn.addEventListener('click', () => {
                    showSection('features');
                    notify('Discover amazing features! 🌟');
                });
            }
        });

        // Back to hero
        const backBtn = cache('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                showSection('hero');
                notify('Welcome back! 👋');
            });
        }

        // Navigation links
        $$('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);

                if (['hero', 'dashboard', 'features'].includes(targetId)) {
                    if (targetId === 'dashboard') {
                        setLoading(true);
                        setTimeout(() => {
                            setLoading(false);
                            showSection(targetId);
                        }, 500);
                    } else {
                        showSection(targetId);
                    }
                }
            });
        });

        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            const hash = location.hash.substring(1);
            if (hash && ['hero', 'dashboard', 'features'].includes(hash)) {
                showSection(hash);
            }
        });
    }

    // Performance monitoring
    function trackPerformance() {
        // Track load time
        window.addEventListener('load', () => {
            const loadTime = perf.now() - startTime;
            console.log(`⚡ SocialDash loaded in ${loadTime.toFixed(2)}ms`);

            if (loadTime < 500) {
                notify('Lightning fast loading! ⚡', 'success');
            }
        });

        // Track memory usage (if available)
        if (perf.memory) {
            setInterval(() => {
                const memory = perf.memory;
                const used = Math.round(memory.usedJSHeapSize / 1048576);
                if (used > 50) { // Alert if using more than 50MB
                    console.warn(`High memory usage: ${used}MB`);
                }
            }, 30000);
        }
    }

    // Intersection Observer for animations (only if supported)
    function initAnimations() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });

            // Observe elements for animation
            $$('.card, .stat-item, .feature').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'all 0.3s ease';
                observer.observe(el);
            });
        }
    }

    // Modal show functions
    function showCreatePostModal() {
        const modal = cache('createPostModal');
        show(modal);
        notify('Create your post! ✍️');
    }

    function showScheduleModal() {
        const modal = cache('scheduleModal');
        show(modal);
        notify('Schedule management! 📅');
    }

    function showAnalyticsModal() {
        const modal = cache('analyticsModal');
        show(modal);
        notify('Analytics dashboard! 📊');
    }

    function showSettingsModal() {
        const modal = cache('settingsModal');
        show(modal);
        notify('Settings panel! ⚙️');
    }

    function hideCreatePostModal() {
        const modal = cache('createPostModal');
        hide(modal);
    }

    function initCreatePost() {
        // Close buttons for all modals
        const closeButtons = [
            { btn: 'closeModal', modal: 'createPostModal' },
            { btn: 'closeScheduleModal', modal: 'scheduleModal' },
            { btn: 'closeAnalyticsModal', modal: 'analyticsModal' },
            { btn: 'closeSettingsModal', modal: 'settingsModal' }
        ];

        closeButtons.forEach(({ btn, modal }) => {
            const closeBtn = cache(btn);
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    hide(cache(modal));
                });
            }
        });

        // Close modals on backdrop click
        ['createPostModal', 'scheduleModal', 'analyticsModal', 'settingsModal'].forEach(modalId => {
            const modal = cache(modalId);
            if (modal) {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        hide(modal);
                    }
                });
            }
        });

        // Settings functionality
        const saveSettingsBtn = cache('saveSettings');
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', () => {
                notify('Settings saved successfully! ✅', 'success');
                hide(cache('settingsModal'));
            });
        }

        // Save draft button
        const saveDraftBtn = cache('saveDraft');
        if (saveDraftBtn) {
            saveDraftBtn.addEventListener('click', () => {
                const content = cache('postContent').value;
                if (content.trim()) {
                    notify('Draft saved successfully! 💾', 'success');
                    hideCreatePostModal();
                } else {
                    notify('Please add some content first!', 'warning');
                }
            });
        }

        // Publish button
        const publishBtn = cache('publishPost');
        if (publishBtn) {
            publishBtn.addEventListener('click', () => {
                const platform = cache('platform').value;
                const content = cache('postContent').value;
                const scheduleTime = cache('scheduleTime').value;

                if (content.trim()) {
                    setLoading(true);
                    setTimeout(() => {
                        setLoading(false);
                        hideCreatePostModal();

                        // Clear form
                        cache('postContent').value = '';
                        cache('scheduleTime').value = '';

                        // Add to activity list
                        addNewActivity(platform, content);

                        if (scheduleTime) {
                            notify(`Post scheduled for ${platform}! 📅`, 'success');
                        } else {
                            notify(`Post published to ${platform}! 🚀`, 'success');
                        }
                    }, 1500);
                } else {
                    notify('Please add some content first!', 'warning');
                }
            });
        }
    }

    // Add new activity to the list
    function addNewActivity(platform, content) {
        const activityList = cache('activityList');
        const platformEmojis = {
            facebook: '📘',
            twitter: '🐦',
            instagram: '📷',
            linkedin: '💼'
        };

        const newActivity = document.createElement('div');
        newActivity.className = 'activity-item';
        newActivity.innerHTML = `
            <span class="platform">${platformEmojis[platform]}</span>
            <div class="activity-content">
                <strong>${content.substring(0, 30)}${content.length > 30 ? '...' : ''}</strong>
                <small>Just now • New post</small>
            </div>
        `;

        activityList.insertBefore(newActivity, activityList.firstChild);

        // Add click functionality to new item
        newActivity.addEventListener('click', () => {
            const title = newActivity.querySelector('strong').textContent;
            notify(`Opening "${title}" on ${platform}`);
        });
    }

    // Keyboard shortcuts
    function initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Prevent shortcuts when typing in inputs
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                if (e.key === 'Escape') {
                    e.target.blur();
                }
                return;
            }

            const key = e.key.toLowerCase();
            const ctrl = e.ctrlKey || e.metaKey;

            // Close modals with Escape
            if (key === 'escape') {
                const modals = ['createPostModal', 'scheduleModal', 'analyticsModal', 'settingsModal', 'searchModal', 'shortcutsModal'];
                modals.forEach(modalId => {
                    const modal = cache(modalId);
                    if (modal && modal.style.display !== 'none') {
                        hide(modal);
                    }
                });

                // Close FAB menu
                const fabMenu = cache('fabMenu');
                if (fabMenu) fabMenu.classList.remove('active');
                return;
            }

            // Ctrl+K - Search
            if (ctrl && key === 'k') {
                e.preventDefault();
                show(cache('searchModal'));
                cache('searchInput').focus();
                return;
            }

            // Ctrl+N - Create post
            if (ctrl && key === 'n') {
                e.preventDefault();
                showCreatePostModal();
                return;
            }

            // Ctrl+S - Schedule
            if (ctrl && key === 's') {
                e.preventDefault();
                showScheduleModal();
                return;
            }

            // Ctrl+A - Analytics
            if (ctrl && key === 'a') {
                e.preventDefault();
                showAnalyticsModal();
                return;
            }

            // Ctrl+, - Settings
            if (ctrl && key === ',') {
                e.preventDefault();
                showSettingsModal();
                return;
            }

            // Single key shortcuts
            if (!ctrl) {
                switch (key) {
                    case 'q':
                        const fabMenu = cache('fabMenu');
                        if (fabMenu) fabMenu.classList.toggle('active');
                        break;
                    case 'h':
                        showSection('hero');
                        break;
                    case 'd':
                        showSection('dashboard');
                        break;
                    case '?':
                        show(cache('shortcutsModal'));
                        break;
                }
            }
        });
    }

    // Floating Action Button
    function initFloatingActionButton() {
        const fab = cache('fab');
        const fabMenu = cache('fabMenu');

        console.log('FAB initialization:', { fab: !!fab, fabMenu: !!fabMenu });

        if (!fab) {
            console.error('FAB element not found!');
            return;
        }
        if (!fabMenu) {
            console.error('FAB menu element not found!');
            return;
        }

        // Make sure FAB is visible
        fab.style.display = 'flex';

        // Test - show menu for 3 seconds
        setTimeout(() => {
            fabMenu.classList.add('active');
            console.log('Test: FAB menu should be visible now');
            setTimeout(() => {
                fabMenu.classList.remove('active');
            }, 3000);
        }, 2000);

        if (fab && fabMenu) {
            fab.addEventListener('click', (e) => {
                e.stopPropagation();
                fabMenu.classList.toggle('active');
                console.log('FAB clicked, menu active:', fabMenu.classList.contains('active'));
                notify('Quick actions menu! ⚡', 'info');
            });

            // FAB menu items
            $$('.fab-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const action = e.currentTarget.getAttribute('data-action');
                    fabMenu.classList.remove('active');

                    setTimeout(() => {
                        if (action === 'create') showCreatePostModal();
                        else if (action === 'schedule') showScheduleModal();
                        else if (action === 'analytics') showAnalyticsModal();
                        else if (action === 'settings') showSettingsModal();
                    }, 100);
                });
            });

            // Close FAB menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!fab.contains(e.target)) {
                    fabMenu.classList.remove('active');
                }
            });
        }
    }

    // Search functionality
    function initSearch() {
        const searchInput = cache('searchInput');
        const searchResults = cache('searchResults');
        const searchModal = cache('searchModal');

        if (searchInput && searchResults) {
            // Search input handler
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();

                $$('.search-item').forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(query)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });

            // Search item clicks
            $$('.search-item[data-action]').forEach(item => {
                item.addEventListener('click', () => {
                    const action = item.getAttribute('data-action');
                    hide(searchModal);
                    searchInput.value = '';

                    setTimeout(() => {
                        if (action === 'create') showCreatePostModal();
                        else if (action === 'schedule') showScheduleModal();
                        else if (action === 'analytics') showAnalyticsModal();
                        else if (action === 'settings') showSettingsModal();
                    }, 100);
                });
            });

            // Close search modal
            const closeSearchBtn = cache('closeSearchModal');
            if (closeSearchBtn) {
                closeSearchBtn.addEventListener('click', () => {
                    hide(searchModal);
                    searchInput.value = '';
                });
            }

            // Close shortcuts modal
            const closeShortcutsBtn = cache('closeShortcutsModal');
            if (closeShortcutsBtn) {
                closeShortcutsBtn.addEventListener('click', () => {
                    hide(cache('shortcutsModal'));
                });
            }
        }
    }

    // Tooltips system
    function initTooltips() {
        const tooltip = cache('tooltip');

        // Add tooltips to elements with title attribute
        $$('[title]').forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                const title = e.target.getAttribute('title');
                if (title && tooltip) {
                    tooltip.textContent = title;
                    tooltip.classList.add('show');

                    const rect = e.target.getBoundingClientRect();
                    tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
                    tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
                }
            });

            element.addEventListener('mouseleave', () => {
                if (tooltip) {
                    tooltip.classList.remove('show');
                }
            });
        });
    }

    // Dark mode functionality
    function initDarkMode() {
        const darkModeToggle = cache('darkMode');
        const savedTheme = localStorage.getItem('theme');

        // Apply saved theme
        if (savedTheme === 'dark') {
            document.body.classList.add('dark');
            if (darkModeToggle) darkModeToggle.checked = true;
        }

        // Dark mode toggle
        if (darkModeToggle) {
            darkModeToggle.addEventListener('change', (e) => {
                if (e.target.checked) {
                    document.body.classList.add('dark');
                    localStorage.setItem('theme', 'dark');
                    notify('Dark mode enabled! 🌙', 'success');
                } else {
                    document.body.classList.remove('dark');
                    localStorage.setItem('theme', 'light');
                    notify('Light mode enabled! ☀️', 'success');
                }
            });
        }
    }

    // Service Worker for offline support (progressive enhancement)
    function initServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                // Register service worker for caching
                const swContent = `
                    const CACHE_NAME = 'socialdash-v1';
                    const urlsToCache = ['/', '/style.css', '/script.js'];

                    self.addEventListener('install', (event) => {
                        event.waitUntil(
                            caches.open(CACHE_NAME)
                                .then((cache) => cache.addAll(urlsToCache))
                        );
                    });

                    self.addEventListener('fetch', (event) => {
                        event.respondWith(
                            caches.match(event.request)
                                .then((response) => response || fetch(event.request))
                        );
                    });
                `;

                const blob = new Blob([swContent], { type: 'application/javascript' });
                const swUrl = URL.createObjectURL(blob);

                navigator.serviceWorker.register(swUrl)
                    .then(() => console.log('✅ Offline support enabled'))
                    .catch(() => console.log('❌ Service worker failed'));
            });
        }
    }

    // Main initialization
    function init() {
        // Initialize all features
        initMobileMenu();
        initNavigation();
        initDashboard();
        initCreatePost();
        initKeyboardShortcuts();
        initFloatingActionButton();
        initSearch();
        initTooltips();
        initDarkMode();
        initAnimations();
        trackPerformance();
        initServiceWorker();

        // Show initial section based on URL hash
        const hash = location.hash.substring(1);
        if (hash && ['hero', 'dashboard', 'features'].includes(hash)) {
            showSection(hash);
        } else {
            showSection('hero');
        }

        // Welcome message
        setTimeout(() => {
            notify('⚡ SocialDash loaded successfully!');
        }, 1000);

        console.log('🚀 SocialDash initialized - Ultra lightweight & super fast!');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Error handling
    window.addEventListener('error', (e) => {
        console.error('Error:', e.error);
        notify('Something went wrong. Please refresh.', 'error');
    });

    // Expose some functions globally for debugging
    window.SocialDash = {
        showSection,
        notify,
        cache,
        stats: () => perf.now() - startTime
    };

})();