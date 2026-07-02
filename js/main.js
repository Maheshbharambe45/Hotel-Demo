document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navLinkItems = document.querySelectorAll('.nav-links a');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
      }
    });

    // Close menu when clicking nav link
    navLinkItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // ==========================================
  // 2. STICKY HEADER & ACTIVE NAV LINK
  // ==========================================
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    // Header background change on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active state in nav based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 3. MENU CATEGORY FILTERING
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      // Filter cards
      menuItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        const itemDiet = item.getAttribute('data-diet'); // veg/nonveg

        let isMatch = false;
        if (filterValue === 'all') {
          isMatch = true;
        } else if (filterValue === 'veg') {
          isMatch = (itemDiet === 'veg');
        } else if (filterValue === 'nonveg') {
          isMatch = (itemDiet === 'nonveg');
        } else {
          isMatch = (itemCategory === filterValue);
        }

        if (isMatch) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.classList.add('show');
          }, 50);
        } else {
          item.classList.remove('show');
          setTimeout(() => {
            item.style.display = 'none';
          }, 300); // match CSS transitions
        }
      });
    });
  });

  // Trigger initial animation for all items
  setTimeout(() => {
    menuItems.forEach(item => {
      item.classList.add('show');
    });
  }, 100);

  // ==========================================
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ==========================================
  const animationElements = document.querySelectorAll('.about-content, .about-image-wrapper, .gallery-item, .contact-form-wrapper, .fade-in-up-scroll');

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target); // trigger animation once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animationElements.forEach(el => {
    animationObserver.observe(el);
  });

  // ==========================================
  // 5. FLOATING WHATSAPP CHAT WIDGET
  // ==========================================
  const waTriggerBtn = document.querySelector('.whatsapp-trigger-btn');
  const waChatBox = document.querySelector('.whatsapp-chat-box');
  const waCloseBtn = document.querySelector('.chat-close-btn');
  const waSendBtn = document.querySelector('.chat-send-btn');
  const waInput = document.querySelector('.chat-input');

  const restaurantPhone = '919876543210'; // Editable default phone number (India format example)

  if (waTriggerBtn && waChatBox && waCloseBtn) {
    // Open/Close Chat Box
    waTriggerBtn.addEventListener('click', () => {
      waChatBox.classList.toggle('active');
      // Hide ping badge when clicked once
      const ping = waTriggerBtn.querySelector('.whatsapp-ping');
      if (ping) ping.style.display = 'none';
    });

    waCloseBtn.addEventListener('click', () => {
      waChatBox.classList.remove('active');
    });

    // Send logic via WhatsApp Web / App API
    const sendWhatsAppMessage = () => {
      const message = waInput.value.trim();
      if (!message) return;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${restaurantPhone}?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
      waInput.value = '';
      waChatBox.classList.remove('active');
    };

    waSendBtn.addEventListener('click', sendWhatsAppMessage);

    waInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendWhatsAppMessage();
      }
    });
  }

  // Pre-fill "Order Now" quick actions on cards
  const orderButtons = document.querySelectorAll('.menu-order-btn, .btn-order-cta');
  orderButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const itemName = btn.getAttribute('data-item-name');
      let text = "Hello Vinay's Kitchen! I would like to place an order.";
      if (itemName) {
        text = `Hello Vinay's Kitchen! I would like to order: ${itemName}. Please confirm.`;
      }
      
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/${restaurantPhone}?text=${encodedText}`, '_blank');
    });
  });

  // ==========================================
  // 6. CONTACT FORM & TOAST NOTIFICATIONS
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const toastContainer = document.getElementById('toastContainer');

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const iconName = type === 'success' ? 'check-circle' : 'alert-circle';
    toast.innerHTML = `
      <i data-lucide="${iconName}"></i>
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    lucide.createIcons();

    // Auto remove
    setTimeout(() => {
      toast.classList.add('hide');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 4000);
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      // Basic validation
      if (!name || !email || !phone || !message) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate API submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Sending...';
      lucide.createIcons();

      setTimeout(() => {
        // Success
        showToast('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        lucide.createIcons();
      }, 1500);
    });
  }

  // Initialize Lucide Icons
  lucide.createIcons();
});
