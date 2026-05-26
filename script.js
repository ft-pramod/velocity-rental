document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuIcon.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(11, 12, 16, 0.98)';
            navLinks.style.padding = '1.5rem 0';
            navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            navLinks.style.alignItems = 'center';
            navLinks.style.gap = '1.5rem';
        }
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });

    // Reset inline styles on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.borderBottom = 'none';
        } else {
            navLinks.style.display = 'none';
        }
    });

    // Setup Date Inputs Min Date
    const pickupInput = document.getElementById('pickup-date');
    const dropoffInput = document.getElementById('dropoff-date');
    
    // Format to YYYY-MM-DDThh:mm for datetime-local
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const minDateTime = now.toISOString().slice(0,16);
    
    pickupInput.min = minDateTime;
    
    pickupInput.addEventListener('change', () => {
        dropoffInput.min = pickupInput.value;
    });

    // Form submission
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const city = document.getElementById('pickup-city').value;
        const pickup = pickupInput.value;
        const dropoff = dropoffInput.value;
        
        if (!pickup || !dropoff) {
            alert('Please select both pickup and dropoff dates.');
            return;
        }
        
        alert(`Searching for cars in ${city.toUpperCase()} from ${new Date(pickup).toLocaleString()} to ${new Date(dropoff).toLocaleString()}...`);
        // Scroll to fleet section to simulate finding cars
        document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
    });

    // Fleet Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const carCards = document.querySelectorAll('.car-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            carCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Trigger a reflow for smooth transition (optional enhancement)
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Wait for transition
                }
            });
        });
    });
    // Book Now → WhatsApp (popup-blocker safe)
    const whatsappNumber = '918603034363';

    document.querySelectorAll('.book-now-btn').forEach(btn => {
        const carName = btn.getAttribute('data-car');
        const carPrice = btn.getAttribute('data-price');

        // Wrap button in an anchor tag pointing to WhatsApp
        const message = `Hi Velocity Car Rental! 🚗%0A%0AI'm interested in booking the *${carName}* at *${carPrice}*.%0A%0APlease share availability and further details. Thank you!`;
        const link = document.createElement('a');
        link.href = `https://wa.me/${whatsappNumber}?text=${message}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.display = 'block';
        link.style.textDecoration = 'none';

        // Replace button with the anchor-wrapped button
        btn.parentNode.insertBefore(link, btn);
        link.appendChild(btn);

        // Remove old click listener dependency — anchor handles navigation now
        btn.style.pointerEvents = 'none'; // let anchor handle it
        link.addEventListener('click', (e) => {
            btn.style.pointerEvents = ''; // restore
        });
    });
});
