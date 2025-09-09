// Main application logic
import { templates, getTemplatesByCategory, searchTemplates, allTags, getTemplateById, getTemplateBySlug, filterTemplatesByTags } from './data.js';
import './navigation.js';
import './animations.js';

// Make template data globally accessible
window.templateData = {
  getTemplateById,
  getTemplateBySlug,
  getTemplatesByCategory,
  searchTemplates,
  filterTemplatesByTags
};

class AmoreApp {
  constructor() {
    this.searchInput = document.getElementById('global-search');
    this.previewGrid = document.getElementById('preview-grid');

    this.expandedSections = {
      reunion: false,
      anniversary: false
    };
    
    this.init();
  }

  init() {
    this.setupHeartGrid();
    // this.renderPreviewGrid(); // Preview grid removed
    this.renderCategorySections();
    this.setupViewMoreButtons();
    this.setupTemplateCardListeners();
    this.setupPricingButton();
    this.setupExploreButton(); // Premium Şablonları İncele butonu için
    
    console.log('Initial expanded sections:', this.expandedSections);
  }

  setupHeartGrid() {
    const heartGrid = document.querySelector('.heart-grid-background');
    if (!heartGrid) return;
    
    // Create 400 heart tiles (20x20 grid)
    for (let i = 0; i < 400; i++) {
      const tile = document.createElement('div');
      tile.className = 'heart-grid-tile';
      tile.style.setProperty('--i', i);
      heartGrid.appendChild(tile);
    }
  }

  setupSearch() {
    let searchTimeout;
    
    this.searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.handleSearch(e.target.value);
      }, 300);
    });
  }

  handleSearch(query) {
    if (!query.trim()) {
      this.renderPreviewGrid();
      this.renderCategorySections();
      return;
    }

    const results = searchTemplates(query);
    this.renderSearchResults(results);
  }

  renderSearchResults(results) {
    // Update preview grid with search results
    this.previewGrid.innerHTML = `
      <div class="search-results">
        <h3>Arama Sonuçları (${results.length})</h3>
        ${this.renderTemplateCards(results.slice(0, 6))}
      </div>
    `;
    
    // Update category sections
    ['reunion', 'anniversary'].forEach(category => {
      const categoryResults = results.filter(t => t.category === category);
      const grid = document.querySelector(`[data-category="${category}"] .templates-grid`);
      const viewMoreBtn = document.querySelector(`[data-category="${category}"] .view-more-btn`);
      
      if (categoryResults.length > 0) {
        grid.innerHTML = this.renderTemplateCards(categoryResults);
        viewMoreBtn.style.display = 'none';
      } else {
        grid.innerHTML = '<p class="no-results">Bu kategoride şablon bulunamadı.</p>';
        viewMoreBtn.style.display = 'none';
      }
    });
    
    // Setup template card listeners for search results
    this.setupTemplateCardListeners();
  }

  renderPreviewGrid() {
    // Preview grid removed, so this function is disabled
    // this.previewGrid.innerHTML = this.renderTemplateCards(samples);
    // this.setupTemplateCardListeners();
  }

  renderCategorySections() {
    ['reunion', 'anniversary'].forEach(category => {
      this.renderCategorySection(category);
    });
  }

  renderCategorySection(category) {
    const allCategoryTemplates = getTemplatesByCategory(category);
    const filteredTemplates = allCategoryTemplates;
    
    console.log(`Rendering category: ${category}`);
    console.log(`Total templates: ${allCategoryTemplates.length}`);
    console.log(`Filtered templates: ${filteredTemplates.length}`);
    console.log(`Expanded state: ${this.expandedSections[category]}`);
    
    // Show limited or all based on expanded state
    const templatesToShow = this.expandedSections[category] 
      ? filteredTemplates 
      : filteredTemplates.slice(0, 6);
    
    console.log(`Templates to show: ${templatesToShow.length}`);
    
    // Find the section by ID first, then find elements within it
    const section = document.getElementById(category);
    if (!section) {
      console.error(`Section not found for category: ${category}`);
      return;
    }
    
    // Render templates
    const grid = section.querySelector('.templates-grid');
    if (grid) {
      grid.innerHTML = this.renderTemplateCards(templatesToShow);
      console.log(`Grid updated for ${category}`);
    } else {
      console.error(`Grid not found for category: ${category}`);
    }
    

    
    // Update view more button
    const viewMoreBtn = section.querySelector('.view-more-btn');
    if (viewMoreBtn) {
      if (filteredTemplates.length <= 6) {
        viewMoreBtn.style.display = 'none';
      } else {
        viewMoreBtn.style.display = 'block';
        viewMoreBtn.textContent = this.expandedSections[category] 
          ? `Daha az ${this.getCategoryName(category)} şablonu göster`
          : `Tüm ${this.getCategoryName(category)} şablonlarını gör`;
      }
      console.log(`View more button updated for ${category}:`, viewMoreBtn.textContent);
    } else {
      console.error(`View more button not found for category: ${category}`);
    }
  }



  getCategoryName(category) {
    const names = {
      'reunion': 'barışma',
      'anniversary': 'yıldönümü'
    };
    return names[category] || category;
  }

  setupViewMoreButtons() {
    console.log('Setting up view more buttons...');
    const buttons = document.querySelectorAll('.view-more-btn');
    console.log('Found view more buttons:', buttons.length);
    
    buttons.forEach((btn, index) => {
      const category = btn.dataset.category;
      console.log(`Button ${index}: category = ${category}`);
      
      btn.addEventListener('click', (e) => {
        // Eğer reunion kategorisi ise, templates.html sayfasına yönlendir
        if (category === 'reunion') {
          console.log('Reunion category clicked, navigating to templates.html');
          window.location.href = './templates.html';
          return;
        }
        
        // Eğer buton bir link ise (href varsa), normal link davranışını kullan
        if (btn.tagName === 'A' && btn.href) {
          console.log('Link button clicked, navigating to:', btn.href);
          return; // Normal link davranışını kullan
        }
        
        // Eğer buton bir button ise, section'ı genişlet
        console.log('Button clicked for category:', category);
        console.log('Before toggle - expandedSections:', this.expandedSections);
        
        this.expandedSections[category] = !this.expandedSections[category];
        
        console.log('After toggle - expandedSections:', this.expandedSections);
        console.log('Category', category, 'expanded:', this.expandedSections[category]);
        
        this.renderCategorySection(category);
      });
      
      console.log(`Event listener added to button ${index} for category ${category}`);
    });
  }


  setupPricingButton() {
    const pricingBtn = document.querySelector('[data-action="how-it-works"]');
    if (pricingBtn) {
      console.log('Pricing button found!');
      pricingBtn.addEventListener('click', () => {
        console.log('Pricing button clicked!');
        this.openPricingModal();
      });
    } else {
      console.log('Pricing button not found!');
    }
  }

  setupExploreButton() {
    const exploreBtn = document.querySelector('[data-action="explore"]');
    if (exploreBtn) {
      console.log('Explore button found!');
      exploreBtn.addEventListener('click', () => {
        console.log('Explore button clicked!');
        this.createTemplatesPage();
      });
    } else {
      console.log('Explore button not found!');
    }
  }

  openPricingModal() {
    const modal = document.getElementById('pricing-modal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'false');
      modal.classList.add('visible');
      
      // Modal'ı kapatma butonlarına event listener ekle
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.closePricingModal();
        });
      }
      
      // Modal dışına tıklayınca kapat
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.closePricingModal();
        }
      });
    }
  }

  closePricingModal() {
    const modal = document.getElementById('pricing-modal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.classList.remove('visible');
    }
  }

  createTemplatesPage() {
    console.log('createTemplatesPage çağrıldı');
    
    // Ana sayfadaki templates.html'e yönlendir
    try {
      // Ana sayfaya dön, sonra templates.html'e git
      if (window.location.pathname.includes('/reunion-') || window.location.pathname.includes('/templates/')) {
        // Eğer reunion klasöründeyse, ana sayfaya dön
        window.location.href = '/';
        console.log('Ana sayfaya dönülüyor...');
      } else {
        // Ana sayfadaysa, templates.html'e git
        window.location.href = './templates.html';
        console.log('Şablonlar sayfasına yönlendiriliyor...');
      }
    } catch (error) {
      console.error('Yönlendirme hatası:', error);
      
      // Alternatif yöntem olarak yeni sekme açmayı dene
      const newWindow = window.open('./templates.html', '_blank');
      if (newWindow) {
        console.log('Şablonlar sayfası yeni sekmede açıldı');
      } else {
        console.error('Yeni sekme açılamadı');
      }
    }
  }
  
  // Reunion template'lerini açmak için fonksiyonlar
  openReunion1() {
    const reunionWindow = window.open('http://localhost:5174', '_blank');
    if (reunionWindow) {
      console.log('Reunion 1 development server açıldı');
    }
  }
  
  openReunion2() {
    const reunionWindow = window.open('http://localhost:5175', '_blank');
    if (reunionWindow) {
      console.log('Reunion 2 development server açıldı');
    }
  }
  
  openReunion3() {
    const reunionWindow = window.open('http://localhost:5176', '_blank');
    if (reunionWindow) {
      console.log('Reunion 3 development server açıldı');
    }
  }

  renderTemplateCards(templates) {
    if (!templates || templates.length === 0) {
      return '<p class="no-results">Şablon bulunamadı.</p>';
    }
    
    return templates.map(template => `
      <div class="template-card fade-in" 
           data-template-id="${template.id}" 
           tabindex="0" 
           role="button"
           aria-label="View ${template.title} website">
        <div class="card-image">
          <svg class="card-watermark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
        <div class="card-content">
          <h4 class="card-title">${template.title}</h4>
          <div class="card-tags">
            ${template.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
          </div>
          <p class="card-excerpt">${template.excerpt}</p>
          <div class="card-actions">
            <button class="card-view-btn" data-website-url="${template.websiteUrl}">Website'i Gör</button>
            <button class="card-whatsapp-btn" data-whatsapp="${template.whatsappNumber}">WhatsApp</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  setupTemplateCardListeners() {
    document.querySelectorAll('.template-card').forEach(card => {
      // Website görüntüleme butonu
      const viewBtn = card.querySelector('.card-view-btn');
      if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const websiteUrl = viewBtn.dataset.websiteUrl;
          if (websiteUrl) {
            window.open(websiteUrl, '_blank');
          }
        });
      }
      
      // WhatsApp butonu
      const whatsappBtn = card.querySelector('.card-whatsapp-btn');
      if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const whatsappNumber = whatsappBtn.dataset.whatsapp;
          if (whatsappNumber) {
            const message = encodeURIComponent('Merhaba! Bu şablon hakkında bilgi almak istiyorum.');
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
          }
        });
      }
    });
  }
}

// Initialize app when everything is loaded
window.addEventListener('load', () => {
  window.AmoreApp = new AmoreApp();
  
  // Re-setup card listeners whenever content changes
  const observer = new MutationObserver(() => {
    if (window.AmoreApp) {
      window.AmoreApp.setupTemplateCardListeners();
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
});

export default AmoreApp;