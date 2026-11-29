// ===================================
// CLIMBING.IN Portfolio JavaScript
// ===================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // LOADING SCREEN
    // ===================================
    const loadingScreen = document.getElementById('loading-screen');
    console.log('Loading screen initialized');

    const waitForImagesToLoad = () => {
        const images = Array.from(document.images);
        const imagePromises = images.map(image => {
            if (image.complete && image.naturalHeight !== 0) {
                return Promise.resolve();
            }
            return new Promise(resolve => {
                image.addEventListener('load', resolve, { once: true });
                image.addEventListener('error', resolve, { once: true });
            });
        });
        return Promise.all(imagePromises);
    };

    const hideLoadingScreen = () => {
        console.log('Hiding loading screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            loadingScreen.style.display = 'none';
            document.body.style.overflow = '';
        }

        const profileWrapper = document.querySelector('.profile-stickers-wrapper');
        if (profileWrapper) {
            profileWrapper.classList.add('hero-animate');
        }

        setTimeout(() => {
            const stickers = document.querySelectorAll('.sticker');
            stickers.forEach(sticker => {
                sticker.classList.add('landed');
            });

            setTimeout(() => {
                const heroFlips = document.querySelectorAll('.hero-animate .sticker, #logo-flip');
                heroFlips.forEach(card => playTeaseAnimation(card));
            }, 800);
        }, 700);

        const profileImage = document.querySelector('.image-flip');
        if (profileImage) {
            profileImage.classList.add('profile-visible');
        }
    };

    waitForImagesToLoad();
    setTimeout(hideLoadingScreen, 7000);

    // ===================================
    // MENU TOGGLE
    // ===================================
    const menuButtonMobile = document.getElementById('menu-button-mobile');
    const mobileMenuDropdown = document.getElementById('mobile-menu-dropdown');
    
    if (menuButtonMobile && mobileMenuDropdown) {
        menuButtonMobile.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileMenuDropdown.classList.toggle('active');
            menuButtonMobile.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuDropdown.contains(e.target) && e.target !== menuButtonMobile && !menuButtonMobile.contains(e.target)) {
                mobileMenuDropdown.classList.remove('active');
                menuButtonMobile.classList.remove('active');
            }
        });
    }

    // Smooth scroll for menu items (desktop and mobile)
    const navLinks = document.querySelectorAll('.nav-link, .menu-item');
    navLinks.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                if (mobileMenuDropdown) {
                    mobileMenuDropdown.classList.remove('active');
                    menuButtonMobile.classList.remove('active');
                }
            }
        });
    });

    // ===================================
    // FLIP CARDS - SIMPLE HOVER ONLY
    // ===================================
    
    // Get all stickers
    const stickers = document.querySelectorAll('.sticker');
    
    // Detect if device is touch-enabled
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    
    // Track flip timeouts for each element
    const flipTimeouts = new WeakMap();
    
    // Stickers: Simple hover flip or tap for mobile
    stickers.forEach(sticker => {
        if (isTouchDevice) {
            // On touch devices, toggle on tap and auto-flip back after 3 seconds
            sticker.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.add('flipped');
                
                // Clear any existing timeout
                if (flipTimeouts.has(this)) {
                    clearTimeout(flipTimeouts.get(this));
                }
                
                // Set new timeout to flip back
                const timeout = setTimeout(() => {
                    this.classList.remove('flipped');
                }, 3000);
                
                flipTimeouts.set(this, timeout);
            });
        } else {
            // On desktop, hover behavior
            sticker.addEventListener('mouseenter', function() {
                this.classList.add('flipped');
            });
            
            sticker.addEventListener('mouseleave', function() {
                this.classList.remove('flipped');
            });
        }
    });
    
    // Logo: hover flip or tap
    const logoFlip = document.getElementById('logo-flip');
    if (logoFlip) {
        if (isTouchDevice) {
            // On touch devices, toggle on tap and auto-flip back after 3 seconds
            logoFlip.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.add('flipped');
                if (flipTimeouts.has(this)) clearTimeout(flipTimeouts.get(this));
                const timeout = setTimeout(() => {
                    this.classList.remove('flipped');
                }, 3000);
                flipTimeouts.set(this, timeout);
            });
        } else {
            // On desktop, hover behavior
            logoFlip.addEventListener('mouseenter', function() {
                this.classList.add('flipped');
            });
            
            logoFlip.addEventListener('mouseleave', function() {
                this.classList.remove('flipped');
            });
        }
    }
    
    // Section headers and other flip cards: hover flip or tap
    const otherFlipCards = document.querySelectorAll('.flip-card:not(.sticker):not(.image-flip):not(.logo-flip)');
    otherFlipCards.forEach(card => {
        if (isTouchDevice) {
            card.addEventListener('click', function(e) {
                // Don't toggle if clicking on a button or link inside
                if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
                    this.classList.add('flipped');
                    
                    // Clear any existing timeout
                    if (flipTimeouts.has(this)) {
                        clearTimeout(flipTimeouts.get(this));
                    }
                    
                    // Set new timeout to flip back
                    const timeout = setTimeout(() => {
                        this.classList.remove('flipped');
                    }, 3000);
                    
                    flipTimeouts.set(this, timeout);
                }
            });
        } else {
            card.addEventListener('mouseenter', function() {
                this.classList.add('flipped');
            });
            
            card.addEventListener('mouseleave', function() {
                this.classList.remove('flipped');
            });
        }
    });

    // ===================================
    // SCROLL ANIMATIONS
    // ===================================
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.3,  // Trigger when 30% of element is visible
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                if (entry.target.classList.contains('project-card')) {
                    entry.target.classList.add('in-view');
                }

                const lazyVideo = entry.target.classList.contains('portrait-video')
                    ? entry.target
                    : entry.target.querySelector('.project-video');
                if (lazyVideo) {
                    if (!lazyVideo.hasAttribute('src') && lazyVideo.dataset.src) {
                        lazyVideo.src = lazyVideo.dataset.src;
                    }
                    if (lazyVideo.hasAttribute('src')) {
                        lazyVideo.play().catch(error => {
                            if (error.name !== 'AbortError') {
                                console.error('Unable to play lazy-loaded video:', error);
                            }
                        });
                    }
                }

                // Tease animation for any flip-capable element when it scrolls into view
                if (entry.target.classList.contains('flip-card') || entry.target.id === 'logo-flip' || entry.target.classList.contains('sticker')) {
                    playTeaseAnimation(entry.target);
                    // intentionally not unobserving so it wiggles EVERY time it's seen
                }
            } else if (entry.target.classList.contains('project-card') || entry.target.classList.contains('portrait-video')) {
                const lazyVideo = entry.target.classList.contains('portrait-video')
                    ? entry.target
                    : entry.target.querySelector('.project-video');
                lazyVideo?.pause();
            }
        });
    }, observerOptions);

    // Observe project cards
    const projectCards = document.querySelectorAll('[data-scroll-animate]');
    projectCards.forEach(card => {
        scrollObserver.observe(card);
    });
    const portraitVideo = document.querySelector('.portrait-video');
    if (portraitVideo) {
        scrollObserver.observe(portraitVideo);
    }

    // Observe all flippable elements for tease animation
    const allFlippables = document.querySelectorAll('.flip-card, #logo-flip, .sticker');
    allFlippables.forEach(flippable => {
        scrollObserver.observe(flippable);
    });

    // ===================================
    // CATEGORY FILTERS
    // ===================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const allProjectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects immediately without delay
            allProjectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    card.classList.add('visible');
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('visible');
                }
            });
        });
    });

    // Helper function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // ===================================
    // PROJECT DETAIL MODAL
    // ===================================
    const projectDetail = document.getElementById('project-detail');
    const closeProjectBtn = document.getElementById('close-project');
    const detailTitleFront = document.getElementById('detail-title-front');
    const detailTitleBack = document.getElementById('detail-title-back');
    const detailDescription = document.getElementById('detail-description');
    const detailImages = document.getElementById('detail-images');
    const prevProjectBtn = document.getElementById('prev-project');
    const nextProjectBtn = document.getElementById('next-project');
    const prevProjectBtnMobile = document.getElementById('prev-project-mobile');
    const nextProjectBtnMobile = document.getElementById('next-project-mobile');

    let currentProjectIndex = 0;
    let projects = [];
    let detailGalleryItems = [];
    let detailGallerySrcsets = [];
    let detailGalleryMobileSrcsets = [];
    let detailGalleryPosters = [];
    let nextDetailGalleryIndex = 0;
    let observedDetailGalleryTail = null;
    let detailGalleryActive = false;
    const detailMediaObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                if (!video.hasAttribute('src') && video.dataset.src) {
                    video.src = video.dataset.src;
                }
                if (video.hasAttribute('src')) {
                    video.play().catch(error => {
                        if (error.name !== 'AbortError') {
                            console.error('Unable to play project detail video:', error);
                        }
                    });
                }
            } else {
                video.pause();
            }
        });
    }, { root: detailImages, rootMargin: '200px 0px' });
    const detailGalleryObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target === observedDetailGalleryTail) {
                detailGalleryObserver.unobserve(entry.target);
                observedDetailGalleryTail = null;
                appendNextDetailGalleryBatch();
            }
        });
    }, { root: detailImages, rootMargin: '400px 0px' });

    function stopDetailMedia() {
        detailGalleryActive = false;
        detailGalleryObserver.disconnect();
        detailMediaObserver.disconnect();
        observedDetailGalleryTail = null;
        detailImages.querySelectorAll('video').forEach(video => {
            video.pause();
            video.removeAttribute('src');
            video.load();
        });
    }

    function clearDetailGallery() {
        stopDetailMedia();
        detailImages.replaceChildren();
        detailGalleryItems = [];
        detailGallerySrcsets = [];
        detailGalleryMobileSrcsets = [];
        detailGalleryPosters = [];
        nextDetailGalleryIndex = 0;
    }

    function observeDetailGalleryTailWhenReady(tail) {
        const pendingImages = Array.from(detailImages.children)
            .slice(-2)
            .filter(media => media.tagName === 'IMG' && !media.complete);

        if (pendingImages.length) {
            Promise.all(pendingImages.map(image => new Promise(resolve => {
                image.addEventListener('load', resolve, { once: true });
                image.addEventListener('error', resolve, { once: true });
            }))).then(() => {
                if (detailImages.lastElementChild === tail) {
                    observeDetailGalleryTail(tail);
                }
            });
            return;
        }

        observeDetailGalleryTail(tail);
    }

    function observeDetailGalleryTail(tail) {
        if (!detailGalleryActive || detailImages.lastElementChild !== tail) {
            return;
        }
        observedDetailGalleryTail = tail;
        detailGalleryObserver.observe(tail);
    }

    function appendNextDetailGalleryBatch() {
        const batchStartIndex = nextDetailGalleryIndex;
        const batch = detailGalleryItems.slice(nextDetailGalleryIndex, nextDetailGalleryIndex + 2);
        nextDetailGalleryIndex += batch.length;

        batch.forEach((imageUrl, batchIndex) => {
            let mediaEl;
            if (imageUrl.toLowerCase().endsWith('.mp4') || imageUrl.toLowerCase().endsWith('.webm')) {
                mediaEl = document.createElement('video');
                mediaEl.dataset.src = imageUrl.startsWith('http') ? imageUrl : ('/' + imageUrl);
                mediaEl.loop = true;
                mediaEl.muted = true;
                mediaEl.playsInline = true;
                mediaEl.preload = 'none';
                mediaEl.setAttribute('aria-label', 'Project video');
                const poster = detailGalleryPosters[batchStartIndex + batchIndex];
                if (poster) {
                    mediaEl.poster = poster.startsWith('http') ? poster : ('/' + poster);
                }
                detailMediaObserver.observe(mediaEl);
            } else {
                mediaEl = document.createElement('img');
                mediaEl.decoding = 'async';
                const imageIndex = batchStartIndex + batchIndex;
                const srcset = window.matchMedia('(max-width: 1024px)').matches
                    ? detailGalleryMobileSrcsets[imageIndex]
                    : detailGallerySrcsets[imageIndex];
                if (srcset) {
                    mediaEl.srcset = srcset;
                    mediaEl.sizes = '(max-width: 1024px) 100vw, calc(100vw - 400px)';
                }
                mediaEl.src = imageUrl.startsWith('http') ? imageUrl : ('/' + imageUrl);
                mediaEl.alt = detailTitleFront.textContent;
            }
            detailImages.appendChild(mediaEl);
        });

        if (nextDetailGalleryIndex < detailGalleryItems.length) {
            const tail = detailImages.lastElementChild;
            if (tail) {
                observeDetailGalleryTailWhenReady(tail);
            }
        }
    }

    // Fetch projects data
    fetch('/api/projects')
        .then(response => response.json())
        .then(data => {
            projects = data;
        });

    // Open project detail
    allProjectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project-id');
            openProjectDetail(projectId);
        });
    });

    function openProjectDetail(projectId, isHistoryAction = false) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        // Handle history state - push state only when opening the modal from outside
        if (!projectDetail.classList.contains('active') && !isHistoryAction) {
            history.pushState({ modal: 'projectDetail' }, '', window.location.href);
        }

        currentProjectIndex = projects.indexOf(project);

        // Populate project details
        detailTitleFront.textContent = project.title;
        detailTitleBack.textContent = project.flip_text || project.title;
        detailDescription.textContent = project.description;

        clearDetailGallery();
        detailGalleryActive = true;
        detailGalleryItems = project.images;
        detailGallerySrcsets = project.gallery_srcsets || [];
        detailGalleryMobileSrcsets = project.gallery_mobile_srcsets || detailGallerySrcsets;
        detailGalleryPosters = project.gallery_posters || [];
        appendNextDetailGalleryBatch();

        // Scroll back to top
        if (detailImages) {
            detailImages.scrollTop = 0;
        }

        // Show modal
        projectDetail.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Trigger tease on the detail header after modal shows
        setTimeout(() => {
            const detailTitleFlip = document.querySelector('.project-detail-left .title-flip');
            if (detailTitleFlip) playTeaseAnimation(detailTitleFlip);
        }, 300);
    }

    // Close project detail
    closeProjectBtn.addEventListener('click', () => closeProjectDetail(false));

    function closeProjectDetail(isHistoryPop = false) {
        const wasActive = projectDetail.classList.contains('active');
        stopDetailMedia();
        projectDetail.classList.remove('active');
        document.body.style.overflow = '';
        
        if (wasActive && !isHistoryPop) {
            history.back();
        }
    }

    // Handle back button / gesture
    window.addEventListener('popstate', function(e) {
        if (projectDetail.classList.contains('active')) {
            closeProjectDetail(true);
        }
    });

    // Previous project
    prevProjectBtn.addEventListener('click', function() {
        currentProjectIndex = currentProjectIndex > 0 ? currentProjectIndex - 1 : projects.length - 1;
        const project = projects[currentProjectIndex];
        openProjectDetail(project.id);
    });

    // Next project
    nextProjectBtn.addEventListener('click', function() {
        currentProjectIndex = currentProjectIndex < projects.length - 1 ? currentProjectIndex + 1 : 0;
        const project = projects[currentProjectIndex];
        openProjectDetail(project.id);
    });

    // Mobile Previous project
    if (prevProjectBtnMobile) {
        prevProjectBtnMobile.addEventListener('click', function() {
            currentProjectIndex = currentProjectIndex > 0 ? currentProjectIndex - 1 : projects.length - 1;
            const project = projects[currentProjectIndex];
            openProjectDetail(project.id);
        });
    }

    // Mobile Next project
    if (nextProjectBtnMobile) {
        nextProjectBtnMobile.addEventListener('click', function() {
            currentProjectIndex = currentProjectIndex < projects.length - 1 ? currentProjectIndex + 1 : 0;
            const project = projects[currentProjectIndex];
            openProjectDetail(project.id);
        });
    }

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && projectDetail.classList.contains('active')) {
            closeProjectDetail(false);
        }
    });

    // ===================================
    // RESUME MODAL
    // ===================================
    const resumeModal = document.getElementById('resume-modal');
    const viewResumeBtn = document.getElementById('view-resume-btn');
    const closeResumeBtn = document.getElementById('close-resume');
    const resumeFrame = resumeModal.querySelector('.resume-iframe');

    if (viewResumeBtn) {
        viewResumeBtn.addEventListener('click', function() {
            if (resumeFrame && !resumeFrame.hasAttribute('src')) {
                resumeFrame.src = resumeFrame.dataset.src;
            }
            resumeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeResumeBtn) {
        closeResumeBtn.addEventListener('click', function() {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close resume modal on ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close resume modal on background click
    resumeModal.addEventListener('click', function(e) {
        if (e.target === resumeModal) {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // ===================================
    // INITIALIZE ANIMATIONS
    // ===================================
    
    // Initial check for elements already in viewport
    setTimeout(() => {
        projectCards.forEach(card => {
            if (isInViewport(card)) {
                card.classList.add('visible');
            }
        });
    }, 100);

    // ===================================
    // UTILITY FUNCTIONS
    // ===================================
    
    function playTeaseAnimation(element) {
        if (!element || element.classList.contains('tease')) return;
        element.classList.add('tease');
        setTimeout(() => {
            element.classList.remove('tease');
        }, 800); // Matches the 0.8s CSS animation duration
    }
    
    console.log('CLIMBING.IN Portfolio loaded successfully!');
});