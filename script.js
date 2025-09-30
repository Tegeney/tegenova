// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');
const skillBars = document.querySelectorAll('.skill-progress');

// Theme Toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    const icon = themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Reset navbar background to use CSS variables
    const navbar = document.querySelector('.navbar');
    navbar.style.background = '';
    navbar.style.backdropFilter = '';
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const icon = themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Smooth scrolling for navigation links
function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Work Filter Functionality
function filterWork(category) {
    workItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
            setTimeout(() => {
                item.style.display = 'block';
            }, 100);
        } else {
            item.classList.add('hidden');
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Contact Form Handling
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    contactForm.classList.add('loading');
    
    // Simulate form submission
    setTimeout(() => {
        // Simulate success (90% success rate for demo)
        const isSuccess = Math.random() > 0.1;
        
        if (isSuccess) {
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        } else {
            showNotification('Failed to send message. Please try again.', 'error');
        }
        
        // Reset form
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.classList.remove('loading');
    }, 2000);
}

// Show notification
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill bars
                if (entry.target.classList.contains('skill-progress')) {
                    const width = entry.target.getAttribute('data-width');
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 200);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.work-item, .skill-category, .about-text, .contact-info, .contact-form');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Observe skill bars separately
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Parallax effect for floating elements
function setupParallax() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 0.3;
            element.style.transform = `translateY(${rate * speed}px)`;
        });
    });
}

// Navbar background on scroll
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const isDark = currentTheme === 'dark';
        
        if (window.scrollY > 50) {
            if (isDark) {
                navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            }
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            if (isDark) {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Active navigation link highlighting
function setupActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Load admin data from API
async function loadAdminData() {
    try {
        // Load profile data
        const profileResponse = await api.getProfile();
        if (profileResponse.profile) {
            const profile = profileResponse.profile;
            if (profile.name) {
                document.querySelector('.hero-title .highlight').textContent = profile.name;
            }
            if (profile.title) {
                document.querySelector('.hero-subtitle').textContent = profile.title;
            }
            if (profile.description) {
                document.querySelector('.hero-description').textContent = profile.description;
            }
            if (profile.email) {
                const emailLink = document.querySelector('.contact-item i.fa-envelope').parentElement;
                emailLink.querySelector('span').textContent = profile.email;
            }
            if (profile.phone) {
                const phoneLink = document.querySelector('.contact-item i.fa-phone').parentElement;
                phoneLink.querySelector('span').textContent = profile.phone;
            }
            if (profile.location) {
                const locationLink = document.querySelector('.contact-item i.fa-map-marker-alt').parentElement;
                locationLink.querySelector('span').textContent = profile.location;
            }
        }

        // Load projects data
        const projectsResponse = await api.getProjects();
        if (projectsResponse.projects && projectsResponse.projects.length > 0) {
            const workGrid = document.querySelector('.work-grid');
            workGrid.innerHTML = projectsResponse.projects.map(project => `
            <div class="work-item" data-category="${project.category}">
                <div class="work-image">
                    <div class="work-image-placeholder">
                        <i class="fas fa-${project.category === 'web' ? 'laptop-code' : project.category === 'mobile' ? 'mobile-alt' : 'palette'}"></i>
                    </div>
                    <div class="work-overlay">
                        <div class="work-links">
                            ${project.links?.live ? `<a href="${project.links.live}" class="work-link"><i class="fas fa-external-link-alt"></i></a>` : ''}
                            ${project.links?.github ? `<a href="${project.links.github}" class="work-link"><i class="fab fa-github"></i></a>` : ''}
                        </div>
                    </div>
                </div>
                <div class="work-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="work-tech">
                        ${project.technologies ? project.technologies.map(tech => 
                            `<span class="tech-tag">${tech}</span>`
                        ).join('') : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

        // Load skills data
        const skillsResponse = await api.getSkills();
        if (skillsResponse.skills && skillsResponse.skills.length > 0) {
            const skills = skillsResponse.skills;
        const skillsContainer = document.querySelector('.skills-categories');
        const skillsByCategory = skills.reduce((acc, skill) => {
            if (!acc[skill.category]) acc[skill.category] = [];
            acc[skill.category].push(skill);
            return acc;
        }, {});

        skillsContainer.innerHTML = Object.entries(skillsByCategory).map(([category, categorySkills]) => `
            <div class="skill-category">
                <h3>${category.charAt(0).toUpperCase() + category.slice(1)} Development</h3>
                <div class="skill-items">
                    ${categorySkills.map(skill => `
                        <div class="skill-item">
                            <span class="skill-name">${skill.name}</span>
                            <div class="skill-bar">
                                <div class="skill-progress" data-width="${skill.level}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

        // Load blog posts
        const postsResponse = await api.getBlogPosts();
        if (postsResponse.posts && postsResponse.posts.length > 0) {
            loadBlogPosts(postsResponse.posts);
        } else {
            showEmptyBlog();
        }
    } catch (error) {
        console.error('Error loading data from API:', error);
        // Fallback to localStorage
        loadFromLocalStorage();
    }
}

// Fallback function to load from localStorage
function loadFromLocalStorage() {
    // Load profile data
    const profile = JSON.parse(localStorage.getItem('admin_profile') || '{}');
    if (profile.name) {
        document.querySelector('.hero-title .highlight').textContent = profile.name;
    }
    if (profile.title) {
        document.querySelector('.hero-subtitle').textContent = profile.title;
    }
    if (profile.description) {
        document.querySelector('.hero-description').textContent = profile.description;
    }
    if (profile.email) {
        const emailLink = document.querySelector('.contact-item i.fa-envelope').parentElement;
        emailLink.querySelector('span').textContent = profile.email;
    }
    if (profile.phone) {
        const phoneLink = document.querySelector('.contact-item i.fa-phone').parentElement;
        phoneLink.querySelector('span').textContent = profile.phone;
    }
    if (profile.location) {
        const locationLink = document.querySelector('.contact-item i.fa-map-marker-alt').parentElement;
        locationLink.querySelector('span').textContent = profile.location;
    }

    // Load projects data
    const projects = JSON.parse(localStorage.getItem('admin_projects') || '[]');
    if (projects.length > 0) {
        const workGrid = document.querySelector('.work-grid');
        workGrid.innerHTML = projects.map(project => `
            <div class="work-item" data-category="${project.category}">
                <div class="work-image">
                    <div class="work-image-placeholder">
                        <i class="fas fa-${project.category === 'web' ? 'laptop-code' : project.category === 'mobile' ? 'mobile-alt' : 'palette'}"></i>
                    </div>
                    <div class="work-overlay">
                        <div class="work-links">
                            ${project.link ? `<a href="${project.link}" class="work-link"><i class="fas fa-external-link-alt"></i></a>` : ''}
                            ${project.github ? `<a href="${project.github}" class="work-link"><i class="fab fa-github"></i></a>` : ''}
                        </div>
                    </div>
                </div>
                <div class="work-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="work-tech">
                        ${project.technologies ? project.technologies.split(',').map(tech => 
                            `<span class="tech-tag">${tech.trim()}</span>`
                        ).join('') : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Load skills data
    const skills = JSON.parse(localStorage.getItem('admin_skills') || '[]');
    if (skills.length > 0) {
        const skillsContainer = document.querySelector('.skills-categories');
        const skillsByCategory = skills.reduce((acc, skill) => {
            if (!acc[skill.category]) acc[skill.category] = [];
            acc[skill.category].push(skill);
            return acc;
        }, {});

        skillsContainer.innerHTML = Object.entries(skillsByCategory).map(([category, categorySkills]) => `
            <div class="skill-category">
                <h3>${category.charAt(0).toUpperCase() + category.slice(1)} Development</h3>
                <div class="skill-items">
                    ${categorySkills.map(skill => `
                        <div class="skill-item">
                            <span class="skill-name">${skill.name}</span>
                            <div class="skill-bar">
                                <div class="skill-progress" data-width="${skill.level}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    // Load blog posts
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]');
    if (posts.length > 0) {
        loadBlogPosts(posts);
    } else {
        showEmptyBlog();
    }
}


// Load blog posts on main website
function loadBlogPosts(posts) {
    const blogGrid = document.getElementById('blogGrid');
    
    if (posts.length === 0) {
        showEmptyBlog();
        return;
    }

    // Sort posts by date (newest first)
    const sortedPosts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    blogGrid.innerHTML = sortedPosts.map(post => `
        <article class="blog-card" data-category="${post.category || 'personal'}">
            <div class="blog-card-image">
                ${post.image ? 
                    `<img src="${post.image}" alt="${post.title}">` : 
                    `<div class="placeholder"><i class="fas fa-image"></i></div>`
                }
            </div>
            <div class="blog-card-content">
                <div class="blog-card-meta">
                    <div class="blog-card-date">
                        <i class="fas fa-calendar"></i>
                        <span>${new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div class="blog-card-category">${post.category || 'Personal'}</div>
                </div>
                <h3 class="blog-card-title">${post.title}</h3>
                <p class="blog-card-excerpt">${post.excerpt || post.content.substring(0, 150) + '...'}</p>
                ${post.tags ? `
                    <div class="blog-card-tags">
                        ${post.tags.split(',').map(tag => 
                            `<span class="blog-card-tag">${tag.trim()}</span>`
                        ).join('')}
                    </div>
                ` : ''}
                <a href="#" class="blog-card-read-more" onclick="openBlogPost('${post.title}')">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');

    // Setup blog filtering
    setupBlogFiltering();
}

function showEmptyBlog() {
    const blogGrid = document.getElementById('blogGrid');
    blogGrid.innerHTML = `
        <div class="blog-empty">
            <i class="fas fa-blog"></i>
            <h3>No posts yet</h3>
            <p>Check back later for new content!</p>
        </div>
    `;
}

function setupBlogFiltering() {
    const filterBtns = document.querySelectorAll('.blog-filter .filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter posts
            const filter = btn.dataset.filter;
            blogCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function openBlogPost(title) {
    // This would open a modal or navigate to a full post view
    // For now, we'll just show an alert
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]');
    const post = posts.find(p => p.title === title);
    
    if (post) {
        // Create a simple modal to display the full post
        showBlogModal(post);
    }
}

function showBlogModal(post) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;

    // Create modal content
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 12px;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        ">
            <button onclick="this.closest('.modal').remove()" style="
                position: absolute;
                top: 15px;
                right: 15px;
                background: #ef4444;
                color: white;
                border: none;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                cursor: pointer;
                font-size: 1.2rem;
            ">×</button>
            
            ${post.image ? `
                <div style="width: 100%; height: 300px; overflow: hidden; border-radius: 12px 12px 0 0;">
                    <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
            ` : ''}
            
            <div style="padding: 30px;">
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px; color: #6b7280; font-size: 0.9rem;">
                    <div style="display: flex; align-items: center; gap: 5px;">
                        <i class="fas fa-calendar"></i>
                        <span>${new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div style="background: #2563eb; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">
                        ${post.category || 'Personal'}
                    </div>
                </div>
                
                <h1 style="font-size: 2rem; font-weight: 700; color: #1f2937; margin-bottom: 20px; line-height: 1.2;">
                    ${post.title}
                </h1>
                
                <div style="color: #374151; line-height: 1.7; font-size: 1.1rem; white-space: pre-wrap;">
                    ${post.content}
                </div>
                
                ${post.tags ? `
                    <div style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 8px;">
                        ${post.tags.split(',').map(tag => 
                            `<span style="background: #f3f4f6; color: #374151; padding: 4px 10px; border-radius: 15px; font-size: 0.8rem; border: 1px solid #e5e7eb;">${tag.trim()}</span>`
                        ).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    modal.className = 'modal';
    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize all functionality
function initializeApp() {
    // Initialize theme
    initializeTheme();
    
    // Load admin data
    loadAdminData();
    
    // Setup intersection observer
    setupIntersectionObserver();
    
    // Setup parallax
    setupParallax();
    
    // Setup navbar scroll effect
    setupNavbarScroll();
    
    // Setup active nav link
    setupActiveNavLink();
    
    // Event listeners
    themeToggle.addEventListener('click', toggleTheme);
    hamburger.addEventListener('click', toggleMobileMenu);
    contactForm.addEventListener('submit', handleContactForm);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
                closeMobileMenu();
            }
        });
    });
    
    // Work filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Filter work items
            const category = btn.getAttribute('data-filter');
            filterWork(category);
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
    // Add typing animation to hero title
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 50);
    }, 500);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to work items
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    // Scroll handling code here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);