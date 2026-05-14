// --- DATABASE & STATE MANAGEMENT ---
const DB = {
    init() {
        if (!localStorage.getItem('imprenta_config')) {
            localStorage.setItem('imprenta_config', JSON.stringify({
                urgencia_multi: 1.5,
                whatsapp_recepcion: '521234567890'
            }));
        }
        if (!localStorage.getItem('imprenta_productos')) {
            localStorage.setItem('imprenta_productos', JSON.stringify([
                { 
                    id: 1, 
                    nombre: 'Tarjetas de Presentación', 
                    categoria: 'Venta Rápida', 
                    precio_base: 250, 
                    unidad: 'Millar', 
                    imagen: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&q=80&w=800', 
                    activo: true 
                },
                { 
                    id: 2, 
                    nombre: 'Folders Institucionales', 
                    categoria: 'Venta Rápida', 
                    precio_base: 15, 
                    unidad: 'Pieza', 
                    imagen: 'https://images.unsplash.com/photo-1606857521015-7f9fdf423740?auto=format&fit=crop&q=80&w=800', 
                    activo: true 
                },
                { 
                    id: 3, 
                    nombre: 'Rotulación de Vehículos', 
                    categoria: 'Gran Formato', 
                    precio_base: 850, 
                    unidad: 'm²', 
                    imagen: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800', 
                    activo: true 
                },
                { 
                    id: 4, 
                    nombre: 'Viniles para Negocios', 
                    categoria: 'Gran Formato', 
                    precio_base: 450, 
                    unidad: 'm²', 
                    imagen: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800', 
                    activo: true 
                },
                { 
                    id: 5, 
                    nombre: 'Lonas Publicitarias (Urgente)', 
                    categoria: 'Entrega Rápida', 
                    precio_base: 180, 
                    unidad: 'm²', 
                    imagen: 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?auto=format&fit=crop&q=80&w=800', 
                    activo: true 
                }
            ]));
        }
        if (!localStorage.getItem('imprenta_pedidos')) {
            localStorage.setItem('imprenta_pedidos', JSON.stringify([]));
        }
    },
    get(key) { return JSON.parse(localStorage.getItem(`imprenta_${key}`)); },
    set(key, val) { localStorage.setItem(`imprenta_${key}`, JSON.stringify(val)); }
};

// --- ROUTER & NAVIGATION ---
const router = {
    currentView: 'home',
    navigate(view, params = {}) {
        this.currentView = view;
        this.params = params;
        this.render();
        window.scrollTo(0, 0);
        // Update nav UI
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('onclick')?.includes(`'${view}'`));
        });
    },
    render() {
        const main = document.getElementById('main-content');
        switch(this.currentView) {
            case 'home': main.innerHTML = UI.home(); break;
            case 'product': main.innerHTML = UI.productDetail(this.params.id); break;
            case 'checkout': main.innerHTML = UI.checkout(this.params); break;
            case 'pedidos': main.innerHTML = UI.orders(); break;
            case 'admin': main.innerHTML = UI.admin(); break;
        }
        lucide.createIcons();
    }
};

// --- UI COMPONENTS & PAGES ---
const UI = {
    home() {
        const productos = DB.get('productos').filter(p => p.activo);
        return `
            <div class="animate-fade-in">
                <div class="flex items-center justify-between mt-4 mb-6">
                    <h2 class="text-xl font-bold font-['Outfit']">Catálogo de Servicios</h2>
                    <span class="text-xs font-semibold px-2 py-1 bg-gray-100 rounded-full text-gray-500">${productos.length} Servicios</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${productos.map(p => `
                        <div onclick="router.navigate('product', {id: ${p.id}})" class="product-card group relative bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100">
                            <div class="aspect-[16/9] overflow-hidden">
                                <img src="${p.imagen}" alt="${p.nombre}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                            </div>
                            <div class="p-5">
                                <div class="flex justify-between items-start mb-2">
                                    <span class="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg badge-${p.categoria.toLowerCase().replace(/ /g, '-')}">
                                        ${p.categoria}
                                    </span>
                                    <span class="text-sm font-bold text-emerald-600">$${p.precio_base} <small class="text-gray-400 font-medium">/${p.unidad}</small></span>
                                </div>
                                <h3 class="font-['Outfit'] text-lg font-bold group-hover:text-emerald-600 transition-colors">${p.nombre}</h3>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    productDetail(id) {
        const p = DB.get('productos').find(x => x.id === id);
        const config = DB.get('config');
        const isUrgente = p.categoria === 'Entrega Rápida';
        const price = isUrgente ? p.precio_base * config.urgencia_multi : p.precio_base;

        return `
            <div class="animate-slide-up">
                <button onclick="router.navigate('home')" class="mb-4 flex items-center gap-2 text-gray-400 font-medium text-sm hover:text-navy transition-colors">
                    <i data-lucide="arrow-left" class="w-4 h-4"></i> Volver al catálogo
                </button>
                <div class="rounded-[32px] overflow-hidden shadow-xl mb-6">
                    <img src="${p.imagen}" alt="${p.nombre}" class="w-full h-64 object-cover">
                </div>
                
                <h2 class="text-2xl font-bold font-['Outfit'] mb-2">${p.nombre}</h2>
                <div class="flex items-center gap-2 mb-6">
                    <span class="badge-${p.categoria.toLowerCase().replace(/ /g, '-')} px-3 py-1 rounded-full text-xs font-bold uppercase">${p.categoria}</span>
                    ${isUrgente ? `<span class="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Multiplicador x${config.urgencia_multi} Aplicado</span>` : ''}
                </div>

                <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
                    <h3 class="font-bold mb-4 flex items-center gap-2">
                        <i data-lucide="calculator" class="w-5 h-5 text-emerald-500"></i> Configurar Pedido
                    </h3>
                    
                    ${p.categoria === 'Gran Formato' ? `
                        <div class="space-y-4">
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Ancho (m)</label>
                                    <input type="number" id="calc-width" placeholder="0.00" step="0.1" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:bg-white text-lg font-bold">
                                </div>
                                <div>
                                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Alto (m)</label>
                                    <input type="number" id="calc-height" placeholder="0.00" step="0.1" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:bg-white text-lg font-bold">
                                </div>
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tipo de Superficie</label>
                                <select id="calc-surface" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:bg-white text-sm font-semibold">
                                    <option>Mate</option>
                                    <option>Brillante</option>
                                    <option>Microperforado</option>
                                </select>
                            </div>
                        </div>
                    ` : `
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Cantidad (${p.unidad}s)</label>
                            <input type="number" id="calc-qty" value="1" min="1" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:bg-white text-lg font-bold">
                        </div>
                    `}
                </div>

                <div class="fixed bottom-24 left-0 right-0 px-6 w-full md:max-w-4xl lg:max-w-5xl mx-auto pointer-events-none">
                    <div class="bg-navy text-white rounded-3xl p-4 flex items-center justify-between shadow-2xl pointer-events-auto">
                        <div class="flex flex-col">
                            <span class="text-[10px] font-bold uppercase opacity-60">Total Estimado</span>
                            <span id="live-total" class="text-xl font-bold text-emerald-400">$${price}</span>
                        </div>
                        <button onclick="logic.goToCheckout(${p.id})" class="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold transition-transform active:scale-95 flex items-center gap-2">
                            Siguiente <i data-lucide="chevron-right" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    checkout(params) {
        const p = DB.get('productos').find(x => x.id === params.id);
        return `
            <div class="animate-fade-in pb-12">
                 <h2 class="text-2xl font-bold font-['Outfit'] mt-6 mb-2">Finalizar Pedido</h2>
                 <p class="text-gray-500 text-sm mb-8">Completa tus datos para procesar la orden.</p>

                 <div class="space-y-6">
                    <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                        <h3 class="font-bold mb-4">Datos del Cliente</h3>
                        <div class="space-y-4">
                            <input type="text" id="client-name" placeholder="Tu Nombre Completo" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent">
                            <input type="tel" id="client-whatsapp" placeholder="WhatsApp (Ej: 521...)" class="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent">
                        </div>
                    </div>

                    <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                        <h3 class="font-bold mb-4">Cargar Arte (PDF/JPG)</h3>
                        <div class="border-2 border-dashed border-gray-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center group hover:border-emerald-500 transition-colors">
                            <div class="p-4 bg-emerald-50 rounded-2xl mb-4 text-emerald-500">
                                <i data-lucide="upload-cloud" class="w-8 h-8"></i>
                            </div>
                            <p class="text-xs font-bold text-gray-400 uppercase">Haz clic para subir archivo</p>
                            <input type="file" id="client-file" class="hidden" onchange="logic.handleFile(this)">
                            <p id="file-name" class="mt-2 text-sm text-emerald-600 font-medium"></p>
                        </div>
                    </div>

                    <button onclick="logic.confirmOrder(${p.id}, ${params.total})" class="w-full bg-emerald-500 text-white py-5 rounded-3xl font-bold text-lg shadow-xl shadow-emerald-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                        <i data-lucide="check-circle" class="w-6 h-6"></i> Confirmar y Enviar
                    </button>
                 </div>
            </div>
        `;
    },

    orders() {
        const pedidos = DB.get('pedidos');
        return `
            <div class="animate-fade-in">
                <h2 class="text-2xl font-bold font-['Outfit'] mt-6 mb-6">Mis Pedidos</h2>
                ${pedidos.length === 0 ? `
                    <div class="flex flex-col items-center justify-center py-20 text-gray-300">
                        <i data-lucide="package" class="w-16 h-16 mb-4 opacity-20"></i>
                        <p class="font-bold uppercase tracking-widest text-xs">No hay pedidos registrados</p>
                    </div>
                ` : `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${pedidos.map(o => `
                            <div class="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
                                <div class="flex justify-between items-start mb-3">
                                    <div>
                                        <span class="text-[10px] font-bold text-gray-400 uppercase">#${o.folio}</span>
                                        <h3 class="font-bold text-navy">${o.servicio}</h3>
                                    </div>
                                    <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${o.estatus === 'Listo' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}">
                                        ${o.estatus}
                                    </span>
                                </div>
                                <div class="flex justify-between items-center text-sm">
                                    <span class="text-gray-500 font-medium">${o.cliente}</span>
                                    <span class="font-bold text-navy">$${o.total}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        `;
    },

    admin() {
        const password = prompt("Ingrese contraseña de administrador:");
        if (password !== "admin123") {
            alert("Acceso denegado");
            router.navigate('home');
            return "";
        }

        const productos = DB.get('productos');
        const config = DB.get('config');

        return `
            <div class="animate-fade-in pb-12">
                <div class="flex items-center justify-between mt-6 mb-8">
                    <h2 class="text-2xl font-bold font-['Outfit']">Panel Admin</h2>
                    <button onclick="router.navigate('home')" class="p-2 bg-gray-100 rounded-xl"><i data-lucide="x" class="w-5 h-5"></i></button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <!-- Global Config -->
                    <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 class="font-bold mb-4 flex items-center gap-2 text-navy">
                            <i data-lucide="settings-2" class="w-5 h-5 text-blue-500"></i> Configuración Global
                        </h3>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Multiplicador Urgencia</label>
                                <input type="number" step="0.1" value="${config.urgencia_multi}" onchange="logic.updateConfig('urgencia_multi', this.value)" class="w-full p-3 bg-gray-50 rounded-xl border-none font-bold">
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">WhatsApp Recepción</label>
                                <input type="text" value="${config.whatsapp_recepcion}" onchange="logic.updateConfig('whatsapp_recepcion', this.value)" class="w-full p-3 bg-gray-50 rounded-xl border-none font-bold">
                            </div>
                        </div>
                    </div>

                    <!-- Inventory -->
                    <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 class="font-bold mb-4 flex items-center gap-2 text-navy">
                            <i data-lucide="package" class="w-5 h-5 text-emerald-500"></i> Gestión de Precios
                        </h3>
                        <div class="space-y-4">
                            ${productos.map(p => `
                                <div class="flex items-center justify-between py-3 border-b border-gray-50 last:border-none">
                                    <div class="flex-grow">
                                        <p class="font-bold text-sm">${p.nombre}</p>
                                        <div class="flex items-center gap-3 mt-1">
                                            <input type="number" value="${p.precio_base}" onchange="logic.updateProduct(${p.id}, 'precio_base', this.value)" class="w-20 p-1 bg-gray-50 rounded-lg text-xs font-bold border-none">
                                            <span class="text-[10px] text-gray-400 uppercase font-bold">/${p.unidad}</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-end gap-2">
                                        <label class="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" ${p.activo ? 'checked' : ''} onchange="logic.updateProduct(${p.id}, 'activo', this.checked)" class="sr-only peer">
                                            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                                        </label>
                                        <span class="text-[9px] font-bold uppercase text-gray-400">${p.activo ? 'Activo' : 'Oculto'}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// --- LOGIC & HELPERS ---
const logic = {
    goToCheckout(productId) {
        const p = DB.get('productos').find(x => x.id === productId);
        const config = DB.get('config');
        let total = 0;

        if (p.categoria === 'Gran Formato') {
            const w = parseFloat(document.getElementById('calc-width').value) || 0;
            const h = parseFloat(document.getElementById('calc-height').value) || 0;
            total = w * h * p.precio_base;
        } else {
            const qty = parseInt(document.getElementById('calc-qty').value) || 0;
            total = qty * p.precio_base;
        }

        if (p.categoria === 'Entrega Rápida') {
            total *= config.urgencia_multi;
        }

        if (total <= 0) {
            alert("Por favor configure una cantidad o medida válida.");
            return;
        }

        router.navigate('checkout', { id: productId, total: total.toFixed(2) });
    },

    handleFile(input) {
        if (input.files && input.files[0]) {
            document.getElementById('file-name').innerText = "✓ " + input.files[0].name;
        }
    },

    confirmOrder(productId, total) {
        const p = DB.get('productos').find(x => x.id === productId);
        const name = document.getElementById('client-name').value;
        const wa = document.getElementById('client-whatsapp').value;
        const config = DB.get('config');

        if (!name || !wa) {
            alert("Por favor complete sus datos de contacto.");
            return;
        }

        const newPedido = {
            folio: 'IMP-' + Math.floor(Math.random() * 10000),
            cliente: name,
            whatsapp: wa,
            servicio: p.nombre,
            total: total,
            estatus: 'Pendiente',
            timestamp: new Date().toISOString()
        };

        const pedidos = DB.get('pedidos');
        pedidos.unshift(newPedido);
        DB.set('pedidos', pedidos);

        // WhatsApp structure
        const text = `*NUEVO PEDIDO - IMPRENTA VIRTUAL*%0A%0A` +
                     `*Folio:* ${newPedido.folio}%0A` +
                     `*Cliente:* ${name}%0A` +
                     `*Servicio:* ${p.nombre}%0A` +
                     `*Total:* $${total}%0A%0A` +
                     `_Favor de contactar al cliente para el archivo de arte._`;
        
        const waLink = `https://wa.me/${config.whatsapp_recepcion}?text=${text}`;
        
        alert("¡Pedido realizado con éxito!");
        window.open(waLink, '_blank');
        router.navigate('home');
    },

    updateConfig(key, val) {
        const config = DB.get('config');
        config[key] = key === 'urgencia_multi' ? parseFloat(val) : val;
        DB.set('config', config);
    },

    updateProduct(id, key, val) {
        const productos = DB.get('productos');
        const p = productos.find(x => x.id === id);
        p[key] = key === 'precio_base' ? parseFloat(val) : val;
        DB.set('productos', productos);
    }
};

// --- INITIALIZATION ---
window.onload = () => {
    DB.init();
    router.render();
    
    document.getElementById('admin-trigger').onclick = () => router.navigate('admin');
};

// Event listener for live total updates in detail view
document.addEventListener('input', (e) => {
    if (['calc-width', 'calc-height', 'calc-qty'].includes(e.target.id)) {
        const productId = router.params.id;
        const p = DB.get('productos').find(x => x.id === productId);
        const config = DB.get('config');
        let total = 0;

        if (p.categoria === 'Gran Formato') {
            const w = parseFloat(document.getElementById('calc-width').value) || 0;
            const h = parseFloat(document.getElementById('calc-height').value) || 0;
            total = w * h * p.precio_base;
        } else {
            const qty = parseInt(document.getElementById('calc-qty').value) || 0;
            total = qty * p.precio_base;
        }

        if (p.categoria === 'Entrega Rápida') {
            total *= config.urgencia_multi;
        }

        const totalEl = document.getElementById('live-total');
        if (totalEl) totalEl.innerText = `$${total.toFixed(2)}`;
    }
});
