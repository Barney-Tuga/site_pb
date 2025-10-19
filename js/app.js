// Adapted product generation and UI from old project; but fetches real products from API
function escapeHtml(s) { return String(s).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }

async function fetchProducts() {
    const res = await fetch('/api/products');
    const products = await res.json();
    const grid = document.querySelector('.product-grid');
    const produtos = products.map(p => ({ nome: p.name, preco: `€${(p.price_cents/100).toFixed(2)}`, imagem: 'https://placehold.co/400x300/6c757d/FFFFFF?text=Produto', categoria: '', codigo: p.sku || `#${p.id}` }));
    grid.innerHTML = produtos.map(produto => `
        <div class="product-card rounded-lg overflow-hidden border border-gray-200">
            <div class="relative overflow-hidden">
                <img src="${produto.imagem}" alt="${escapeHtml(produto.nome)}" class="w-full h-48 object-cover">
                <div class="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">${escapeHtml(produto.codigo)}</div>
            </div>
            <div class="p-4">
                <h3 class="font-semibold text-gray-800 mb-2">${escapeHtml(produto.nome)}</h3>
                <div class="flex justify-between items-center mb-3">
                    <span class="text-blue-600 font-bold">${escapeHtml(produto.preco)}</span>
                    <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${escapeHtml(produto.categoria)}</span>
                </div>
                <div class="flex gap-2">
                    <a href="produto.html" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded transition-colors text-sm">Detalhes</a>
                    <button class="bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 rounded transition-colors"><i class="fas fa-shopping-cart"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => { fetchProducts(); });
