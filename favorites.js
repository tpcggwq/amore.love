// Favorites management
class FavoritesManager {
  constructor() {
    this.favorites = this.loadFavorites();
    this.badge = document.querySelector('.favorites-badge');
    this.drawer = document.getElementById('favorites-drawer');
    this.content = document.getElementById('favorites-content');
    this.toggle = document.querySelector('.favorites-toggle');
    this.closeBtn = document.querySelector('.drawer-close');
    
    this.init();
  }

  init() {
    this.updateBadge();
    this.toggle.addEventListener('click', () => this.openDrawer());
    this.closeBtn.addEventListener('click', () => this.closeDrawer());
    
    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.drawer.classList.contains('visible')) {
        this.closeDrawer();
      }
    });
    
    // Close on outside click
    this.drawer.addEventListener('click', (e) => {
      if (e.target === this.drawer) {
        this.closeDrawer();
      }
    });
  }

  loadFavorites() {
    try {
      return JSON.parse(localStorage.getItem('Amore-favorites') || '[]');
    } catch {
      return [];
    }
  }

  saveFavorites() {
    localStorage.setItem('Amore-favorites', JSON.stringify(this.favorites));
  }

  isFavorite(templateId) {
    return this.favorites.includes(templateId);
  }

  toggle(templateId) {
    const index = this.favorites.indexOf(templateId);
    
    if (index === -1) {
      this.favorites.push(templateId);
      this.triggerConfetti();
      this.showToast('Favorilere eklendi!', 'success');
    } else {
      this.favorites.splice(index, 1);
      this.showToast('Favorilerden kaldırıldı');
    }
    
    this.saveFavorites();
    this.updateBadge();
    this.updateFavoriteButtons();
    this.renderFavorites();
    
    return !this.isFavorite(templateId);
  }

  updateBadge() {
    const count = this.favorites.length;
    this.badge.textContent = count > 0 ? count : '';
  }

  updateFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
      const templateId = btn.dataset.templateId;
      if (templateId && this.isFavorite(templateId)) {
        btn.classList.add('favorited');
        btn.setAttribute('aria-label', 'Favorilerden kaldır');
      } else {
        btn.classList.remove('favorited');
        btn.setAttribute('aria-label', 'Favorilere ekle');
      }
    });
  }

  openDrawer() {
    this.drawer.classList.add('visible');
    this.drawer.setAttribute('aria-hidden', 'false');
    this.renderFavorites();
    
    // Focus first focusable element
    const firstFocusable = this.drawer.querySelector('button');
    if (firstFocusable) firstFocusable.focus();
  }

  closeDrawer() {
    this.drawer.classList.remove('visible');
    this.drawer.setAttribute('aria-hidden', 'true');
    this.toggle.focus();
  }

  renderFavorites() {
    if (this.favorites.length === 0) {
      this.content.innerHTML = `
        <div class="empty-favorites">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <p>Nothing here yet—heart a template to save it.</p>
        </div>
      `;
      return;
    }

      // Get templates from global data (imported in main.js)
      const favoriteTemplates = this.favorites
        .map(id => window.templateData?.getTemplateById?.(id))
        .filter(Boolean);

      this.content.innerHTML = `
        <div class="favorites-list">
          ${favoriteTemplates.map(template => `
            <div class="favorite-item" data-template-id="${template.id}">
              <div class="favorite-content">
                <h5 class="favorite-title">${template.title}</h5>
                <div class="favorite-tags">
                  ${template.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <p class="favorite-excerpt">${template.excerpt}</p>
              </div>
              <div class="favorite-actions">
                <button class="btn btn-outline btn-sm preview-btn" data-template-id="${template.id}">Önizle</button>
                <button class="btn btn-outline btn-sm favorite-remove" data-template-id="${template.id}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      // Add remove listeners
      this.content.querySelectorAll('.favorite-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.toggle(btn.dataset.templateId);
        });
      });

      // Add preview listeners
      this.content.querySelectorAll('.preview-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const templateId = btn.dataset.templateId;
          const template = window.templateData?.getTemplateById?.(templateId);
          if (template && template.websiteUrl) {
            window.open(template.websiteUrl, '_blank');
          }
        });
      });
    }

  triggerConfetti() {
    if (window.confetti) {
      window.confetti.burst();
    }
  }

  showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('visible');
    });
    
    // Auto remove
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }
}

// Export for global access
window.favoritesManager = new FavoritesManager();
export default window.favoritesManager;