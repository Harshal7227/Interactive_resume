
        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Mobile Menu Toggle
            const menuBtn = document.querySelector('.menu-btn');
            const navLinks = document.querySelector('.nav-links');
            
            menuBtn.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function() {
                    navLinks.classList.remove('active');
                });
            });
            
            // Animate elements on scroll
            const animateElements = document.querySelectorAll('.animate');
            
            function checkScroll() {
                animateElements.forEach(element => {
                    const elementPosition = element.getBoundingClientRect().top;
                    const screenPosition = window.innerHeight / 1.3;
                    
                    if (elementPosition < screenPosition) {
                        element.classList.add('animated');
                    }
                });
            }
            
            // Initial check
            checkScroll();
            
            // Listen for scroll events
            window.addEventListener('scroll', checkScroll);
            
            // Skill bar animation
            const skillLevels = document.querySelectorAll('.skill-level');
            
            function animateSkillBars() {
                skillLevels.forEach(skill => {
                    const level = skill.getAttribute('data-level');
                    skill.style.width = level + '%';
                });
            }
            
            // Use Intersection Observer to animate skill bars when in view
            const skillsSection = document.querySelector('.skills');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateSkillBars();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(skillsSection);
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Popup functionality for skill details
            const popup = document.querySelector('.popup');
            const closePopup = document.querySelector('.close-popup');
            const popupText = document.getElementById('popup-text');
            
            // Sample skill details
            const skillDetails = {
                'HTML/CSS': 'Over 5 years of experience building responsive and accessible web interfaces using semantic HTML and modern CSS techniques including Flexbox, Grid, and CSS animations.',
                'JavaScript': 'Strong knowledge of vanilla JavaScript, ES6+ features, and modern frameworks. Experience with DOM manipulation, AJAX, and building single-page applications.',
                'React': '2 years of experience building React applications with hooks, context API, and Redux for state management. Familiar with Next.js and Gatsby.',
                'Figma': 'Primary design tool for creating wireframes, prototypes, and high-fidelity mockups. Experience with design systems and component libraries.',
                'Git/GitHub': 'Proficient in version control with Git. Experience with collaborative workflows, pull requests, and code reviews on GitHub.',
                'Responsive Design': 'Expertise in creating websites that work seamlessly across all device sizes using mobile-first approaches and responsive breakpoints.'
            };
            
            // Add click event to skill items
            document.querySelectorAll('.skill-item').forEach(item => {
                item.addEventListener('click', function() {
                    const skillName = this.querySelector('.skill-name span:first-child').textContent;
                    
                    if (skillDetails[skillName]) {
                        popupText.textContent = skillDetails[skillName];
                        popup.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                });
            });
            
            // Close popup
            closePopup.addEventListener('click', function() {
                popup.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
            
            // Close popup when clicking outside
            popup.addEventListener('click', function(e) {
                if (e.target === popup) {
                    popup.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Form submission
            const contactForm = document.querySelector('.contact-form');
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simple form validation
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value;
                
                if (name && email && subject && message) {
                    // In a real application, you would send the form data to a server
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });
        });
