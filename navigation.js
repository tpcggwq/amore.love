// Navigation and routing functionality
class NavigationManager {
  constructor() {
    this.header = document.getElementById('header');
    this.mobileToggle = document.querySelector('.mobile-menu-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    
    this.init();
  }

  init() {
    this.setupScrollDetection();
    this.setupMobileMenu();
    this.setupSmoothScroll();
    this.setupActiveNavigation();
    this.handleInitialHash();
  }

  setupScrollDetection() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      const introHeight = document.getElementById('intro').offsetHeight;
      
      // Show/hide header based on scroll position
      if (currentScroll > introHeight * 0.8) {
        this.header.classList.add('visible');
      } else {
        this.header.classList.remove('visible');
      }
      
      lastScroll = currentScroll;
    });
  }

  setupMobileMenu() {
    this.mobileToggle.addEventListener('click', () => {
      const isExpanded = this.mobileToggle.getAttribute('aria-expanded') === 'true';
      
      this.mobileToggle.setAttribute('aria-expanded', !isExpanded);
      this.navMenu.classList.toggle('visible');
      
      if (!isExpanded) {
        // Focus first nav link when opening
        const firstLink = this.navMenu.querySelector('.nav-link');
        if (firstLink) firstLink.focus();
      }
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.navMenu.classList.contains('visible')) {
        this.closeMobileMenu();
      }
    });

    // Close when clicking nav links
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    });
  }

  closeMobileMenu() {
    this.mobileToggle.setAttribute('aria-expanded', 'false');
    this.navMenu.classList.remove('visible');
    this.mobileToggle.focus();
  }

  setupSmoothScroll() {
    // Handle scroll cue
    document.querySelector('.scroll-cue').addEventListener('click', () => {
      this.scrollToMain();
    });

    // Handle logo click
    document.querySelector('.logo-link').addEventListener('click', (e) => {
      e.preventDefault();
      this.scrollToTop();
    });

    // Handle explore button
    document.querySelector('[data-action="explore"]').addEventListener('click', () => {
      this.scrollToMain();
    });
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  scrollToMain() {
    const mainSection = document.querySelector('.hero-section');
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  setupActiveNavigation() {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const navLink = document.querySelector(`[href="#${entry.target.id}"]`);
        
        if (entry.isIntersecting) {
          // Remove active from all links
          this.navLinks.forEach(link => link.classList.remove('active'));
          // Add active to current link
          if (navLink) navLink.classList.add('active');
        }
      });
    }, observerOptions);

    // Observe category sections
    document.querySelectorAll('#reunion, #anniversary').forEach(section => {
      observer.observe(section);
    });
  }

  handleInitialHash() {
    const hash = window.location.hash;
    
    if (hash.startsWith('#template=')) {
      const slug = hash.replace('#template=', '');
      // Open template website if available
      const template = window.templateData?.getTemplateBySlug?.(slug);
      if (template && template.websiteUrl) {
        window.open(template.websiteUrl, '_blank');
      }
    } else if (hash && hash !== '#intro') {
      // Scroll to section after a brief delay
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }

  updateHash(hash) {
    window.history.replaceState(null, null, hash);
  }
}

// Export for global access
window.navigationManager = new NavigationManager();
export default window.navigationManager;