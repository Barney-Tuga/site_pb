// Menu responsivo
class MobileMenu {
    constructor() {
        this.menuToggle = document.getElementById('menu-toggle');
        this.mobileMenu = document.getElementById('mobile-menu');
        this.searchContainer = document.querySelector('.flex-1.max-w-2xl.mx-8');
        this.searchToggle = null;
        this.searchIsOpen = false; // Controle explícito do estado
        this.init();
    }

    init() {
        if (this.menuToggle && this.mobileMenu) {
            this.menuToggle.addEventListener('click', () => {
                this.mobileMenu.classList.toggle('hidden');
                this.menuToggle.innerHTML = this.mobileMenu.classList.contains('hidden') 
                    ? '<i class="fas fa-bars"></i>' 
                    : '<i class="fas fa-times"></i>';
            });

            // Fechar menu ao clicar em um link
            const menuLinks = this.mobileMenu.querySelectorAll('a');
            menuLinks.forEach(link => {
                link.addEventListener('click', () => {
                    this.mobileMenu.classList.add('hidden');
                    this.menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }

        // Implementar barra de pesquisa responsiva
        this.initResponsiveSearch();
    }

    initResponsiveSearch() {
        if (!this.searchContainer) return;

        // Criar botão de pesquisa mobile
        this.searchToggle = document.createElement('button');
        this.searchToggle.innerHTML = '<i class="fas fa-search"></i>';
        this.searchToggle.className = 'md:hidden text-gray-600 hover:text-blue-600 p-2';
        this.searchToggle.setAttribute('aria-label', 'Abrir pesquisa');
        this.searchToggle.id = 'search-toggle';

        // Adicionar botão antes do menu toggle
        if (this.menuToggle && this.menuToggle.parentNode) {
            this.menuToggle.parentNode.insertBefore(this.searchToggle, this.menuToggle);
        }

        // Ocultar barra de pesquisa em telas pequenas
        this.searchContainer.classList.add('hidden', 'md:block');

        // Event listener para o botão de pesquisa
        this.searchToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!this.searchIsOpen) {
                this.openSearch();
            } else {
                this.closeSearch();
            }
        });

        // Fechar pesquisa ao clicar fora
        document.addEventListener('click', (e) => {
            if (this.searchIsOpen && 
                !this.searchContainer.contains(e.target) && 
                !this.searchToggle.contains(e.target)) {
                this.closeSearch();
            }
        });
    }

    openSearch() {
        if (this.searchIsOpen) return; // Prevenir dupla abertura
        
        console.log('Abrindo pesquisa...'); // Debug
        this.searchContainer.classList.remove('hidden', 'md:block');
        this.searchContainer.classList.add('fixed', 'top-16', 'left-4', 'right-4', 'z-50', 'bg-white', 'p-4', 'rounded-lg', 'shadow-lg');
        this.searchToggle.innerHTML = '<i class="fas fa-times"></i>';
        this.searchIsOpen = true;
        
        // Focar no campo de pesquisa quando abrir
        const searchInput = this.searchContainer.querySelector('#search');
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 100);
        }
    }

    closeSearch() {
        if (!this.searchIsOpen) return; // Prevenir duplo fechamento
        
        console.log('Fechando pesquisa...'); // Debug
        this.searchContainer.classList.add('hidden', 'md:block');
        this.searchContainer.classList.remove('fixed', 'top-16', 'left-4', 'right-4', 'z-50', 'bg-white', 'p-4', 'rounded-lg', 'shadow-lg');
        this.searchToggle.innerHTML = '<i class="fas fa-search"></i>';
        this.searchIsOpen = false;
    }
}

// Slideshow com navegação
class Slideshow {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.autoPlayInterval = null;
        
        this.init();
    }

    init() {
        // Mostrar primeiro slide
        this.showSlide(this.currentSlide);

        // Event listeners para setas
        const prevBtn = document.querySelector('.slide-prev');
        const nextBtn = document.querySelector('.slide-next');

        if (prevBtn) prevBtn.addEventListener('click', () => this.prevSlide());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSlide());

        // Event listeners para indicadores
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.showSlide(index));
        });

        // Auto-play
        this.startAutoPlay();

        // Pausar auto-play quando hover
        const slideshowContainer = document.querySelector('.slideshow-container');
        if (slideshowContainer) {
            slideshowContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
            slideshowContainer.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }

    showSlide(n) {
        // Esconder todos os slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.indicators.forEach(indicator => indicator.classList.remove('active'));

        // Mostrar slide atual
        this.currentSlide = (n + this.slides.length) % this.slides.length;
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
    }

    nextSlide() {
        this.showSlide(this.currentSlide + 1);
    }

    prevSlide() {
        this.showSlide(this.currentSlide - 1);
    }

    startAutoPlay() {
        this.stopAutoPlay(); // Limpar intervalo anterior
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Gerar produtos de exemplo
function gerarProdutos(container) {
    const produtos = [
        { nome: "Produto Premium 1", preco: "€29.99", imagem: "https://placehold.co/400x300/3B82F6/FFFFFF?text=Produto+1", categoria: "eletrônicos" },
        { nome: "Produto Especial 2", preco: "€39.99", imagem: "https://placehold.co/400x300/10B981/FFFFFF?text=Produto+2", categoria: "casa" },
        { nome: "Produto Inovador 3", preco: "€49.99", imagem: "https://placehold.co/400x300/F59E0B/FFFFFF?text=Produto+3", categoria: "eletrônicos" },
        { nome: "Produto Exclusivo 4", preco: "€59.99", imagem: "https://placehold.co/400x300/EF4444/FFFFFF?text=Produto+4", categoria: "escritório" },
        { nome: "Produto Moderno 5", preco: "€69.99", imagem: "https://placehold.co/400x300/8B5CF6/FFFFFF?text=Produto+5", categoria: "casa" },
        { nome: "Produto Elegante 6", preco: "€79.99", imagem: "https://placehold.co/400x300/06B6D4/FFFFFF?text=Produto+6", categoria: "eletrônicos" },
        { nome: "Produto Durável 7", preco: "€89.99", imagem: "https://placehold.co/400x300/84CC16/FFFFFF?text=Produto+7", categoria: "escritório" },
        { nome: "Produto Premium 8", preco: "€99.99", imagem: "https://placehold.co/400x300/F97316/FFFFFF?text=Produto+8", categoria: "casa" }
    ];

    const grid = document.querySelector(container);
    if(grid) {
        grid.innerHTML = produtos.map(produto => `
            <div class="bg-white rounded-lg shadow-md overflow-hidden produto-card transition-transform duration-300 hover:scale-105">
                <img src="${produto.imagem}" alt="${produto.nome}" class="w-full h-48 object-cover">
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">${produto.nome}</h3>
                    <p class="text-xl font-bold text-blue-600 mb-4">${produto.preco}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">${produto.categoria}</span>
                        <a href="produto.html" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                            Ver Detalhes
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Funcionalidade de busca
function initSearch() {
    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const productCards = document.querySelectorAll('.produtos-grid > div');
            
            productCards.forEach(card => {
                const productName = card.querySelector('h3').textContent.toLowerCase();
                if (productName.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Inicializar tudo quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar menu mobile
    new MobileMenu();
    
    // Inicializar slideshow se existir na página
    if (document.querySelector('.slideshow-container')) {
        new Slideshow();
    }
    
    // Gerar produtos nas páginas
    gerarProdutos('.produtos-grid');
    
    // Inicializar funcionalidade de busca
    initSearch();
});
