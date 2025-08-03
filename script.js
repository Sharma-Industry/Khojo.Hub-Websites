// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
                menuToggle.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                document.body.style.overflow = '';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
    // Add event listener to window to close the mobile menu when clicking outside
    window.addEventListener('click', function(e) {
        if (navLinks && navLinks.classList.contains('active') && !navLinks.contains(e.target) && e.target !== menuToggle) {
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
            if (menuToggle) {
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
    
    // Search Functionality
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const category = document.getElementById('category').value;
            const location = document.getElementById('location').value;
            const keywords = document.getElementById('search').value;
            
            // In a real application, this would perform a search using these values
            alert(`Searching for ${keywords} in ${category || 'all categories'} ${location ? 'near ' + location : ''}`);
            
            // This would typically redirect to a search results page or filter the current page
            // window.location.href = `search-results.html?category=${category}&location=${location}&keywords=${keywords}`;
        });
    }
    
    // Animated Statistics Counter when in viewport
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;
    
    function animateStats() {
        if (stats.length > 0 && !counted) {
            const statsSection = document.querySelector('.stats');
            if (statsSection) {
                const sectionTop = statsSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (sectionTop < windowHeight - 100) {
                    stats.forEach(stat => {
                        const target = parseInt(stat.textContent.replace(/,/g, ''));
                        let count = 0;
                        const duration = 2000; // 2 seconds
                        const increment = target / (duration / 20); // Update every 20ms
                        
                        const interval = setInterval(() => {
                            count += increment;
                            if (count >= target) {
                                stat.textContent = target.toLocaleString();
                                clearInterval(interval);
                            } else {
                                stat.textContent = Math.floor(count).toLocaleString();
                            }
                        }, 20);
                    });
                    
                    counted = true;
                }
            }
        }
    }
    
    // Run on scroll and on page load
    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on page load
    
    // Form Validation
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value.trim() === '') {
                alert('Please enter your email address');
            } else {
                alert('Thank you for subscribing to our newsletter!');
                newsletterForm.reset();
            }
        });
    }
    
    // Add scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    document.body.appendChild(scrollTopBtn);
    
    // Style the button
    Object.assign(scrollTopBtn.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: 'var(--primary-color)',
        color: 'white',
        border: 'none',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
        display: 'none',
        cursor: 'pointer',
        zIndex: '99',
        fontSize: '16px',
        transition: 'all 0.3s ease'
    });
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when button is clicked
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect for scroll-to-top button
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    });
});