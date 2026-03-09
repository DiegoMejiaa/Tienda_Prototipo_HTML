/**
 * LIENZO VESTIBLE - Sistema de Facturación
 * JavaScript Principal
 */

// ============================================
// DATOS DE EJEMPLO (SIMULACIÓN DE BD)
// ============================================

const db = {
    usuarios: [
        { id: 1, nombre: 'Administrador', email: 'admin@lienzo.com', rol: 'Administrador', activo: true },
        { id: 2, nombre: 'María García', email: 'maria@lienzo.com', rol: 'Gerente', activo: true },
        { id: 3, nombre: 'Juan Pérez', email: 'juan@lienzo.com', rol: 'Cajero', activo: true },
        { id: 4, nombre: 'Ana López', email: 'ana@lienzo.com', rol: 'Bodeguero', activo: true },
        { id: 5, nombre: 'Carlos Ruiz', email: 'carlos@lienzo.com', rol: 'Cajero', activo: false }
    ],
    productos: [
        { id: 1, nombre: 'Camisa Formal Blanca', categoria: 'Camisas', talla: 'M', color: 'Blanco', marca: 'Zara', precio: 899, stock: 45, minimo: 10, imagen: '👔' },
        { id: 2, nombre: 'Pantalón Negro Slim', categoria: 'Pantalones', talla: '32', color: 'Negro', marca: 'H&M', precio: 1299, stock: 28, minimo: 15, imagen: '👖' },
        { id: 3, nombre: 'Vestido Rojo Elegante', categoria: 'Vestidos', talla: 'S', color: 'Rojo', marca: 'Mango', precio: 2499, stock: 12, minimo: 8, imagen: '👗' },
        { id: 4, nombre: 'Blusa Floral', categoria: 'Blusas', talla: 'L', color: 'Multicolor', marca: 'Zara', precio: 699, stock: 56, minimo: 20, imagen: '👚' },
        { id: 5, nombre: 'Chaqueta de Cuero', categoria: 'Chaquetas', talla: 'XL', color: 'Negro', marca: 'Pull&Bear', precio: 3499, stock: 8, minimo: 5, imagen: '🧥' },
        { id: 6, nombre: 'Falda Plisada', categoria: 'Faldas', talla: 'M', color: 'Beige', marca: 'Stradivarius', precio: 899, stock: 23, minimo: 10, imagen: '👗' },
        { id: 7, nombre: 'Suéter de Lana', categoria: 'Suéteres', talla: 'L', color: 'Gris', marca: 'Mango', precio: 1599, stock: 34, minimo: 15, imagen: '🧶' },
        { id: 8, nombre: 'Short Denim', categoria: 'Shorts', talla: 'M', color: 'Azul', marca: 'Bershka', precio: 599, stock: 67, minimo: 25, imagen: '🩳' },
        { id: 9, nombre: 'Camiseta Básica', categoria: 'Camisetas', talla: 'S', color: 'Blanco', marca: 'H&M', precio: 299, stock: 5, minimo: 30, imagen: '👕' },
        { id: 10, nombre: 'Abrigo Largo', categoria: 'Abrigos', talla: 'M', color: 'Camel', marca: 'Massimo', precio: 4999, stock: 3, minimo: 5, imagen: '🧥' }
    ],
    ventas: [
        { id: 'V001', fecha: '2026-03-09', cliente: 'Cliente General', total: 2198, cajero: 'Juan Pérez', estado: 'Completada' },
        { id: 'V002', fecha: '2026-03-09', cliente: 'María López', total: 899, cajero: 'Juan Pérez', estado: 'Completada' },
        { id: 'V003', fecha: '2026-03-08', cliente: 'Cliente General', total: 4798, cajero: 'Ana Ruiz', estado: 'Completada' },
        { id: 'V004', fecha: '2026-03-08', cliente: 'Pedro Sánchez', total: 1299, cajero: 'Juan Pérez', estado: 'Completada' },
        { id: 'V005', fecha: '2026-03-07', cliente: 'Cliente General', total: 3398, cajero: 'Ana Ruiz', estado: 'Completada' }
    ],
    facturas: [
        { id: 'F001', cai: '123456-789012-345678-901234-567890-12', rtn: '08011990123456', fecha: '2026-03-09', cliente: 'María López', total: 899, estado: 'Emitida' },
        { id: 'F002', cai: '123456-789012-345678-901234-567890-13', rtn: '08011990876543', fecha: '2026-03-08', cliente: 'Pedro Sánchez', total: 1299, estado: 'Emitida' },
        { id: 'F003', cai: '123456-789012-345678-901234-567890-14', rtn: 'CF', fecha: '2026-03-07', cliente: 'Consumidor Final', total: 2198, estado: 'Emitida' }
    ],
    carrito: [],
    sucursales: [
        { id: 1, nombre: 'Sucursal Centro', direccion: 'Calle Principal #123', telefono: '2777-0001', activa: true },
        { id: 2, nombre: 'Sucursal Norte', direccion: 'Av. Norte #456', telefono: '2777-0002', activa: true },
        { id: 3, nombre: 'Sucursal Sur', direccion: 'Blvd. Sur #789', telefono: '2777-0003', activa: false }
    ]
};

// Usuario actual (simulado)
let currentUser = null;

// ============================================
// UTILIDADES
// ============================================

function formatMoney(amount) {
    return 'L ' + amount.toLocaleString('es-HN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-HN', options);
}

function generateId(prefix) {
    return prefix + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    toast.innerHTML = `
        <span>${icons[type]}</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// AUTENTICACIÓN
// ============================================

function initLogin() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simulación de autenticación
            if (email && password) {
                currentUser = {
                    nombre: 'Administrador',
                    email: email,
                    rol: 'Administrador'
                };
                showToast('¡Bienvenido a Lienzo Vestible!', 'success');
                setTimeout(() => {
                    window.location.href = 'pages/dashboard.html';
                }, 1000);
            } else {
                showToast('Por favor complete todos los campos', 'error');
            }
        });
    }

    const forgotLink = document.getElementById('forgotPassword');
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            const email = prompt('Ingrese su correo electrónico:');
            if (email) {
                showToast('Se ha enviado un enlace de recuperación a ' + email, 'success');
            }
        });
    }
}

function logout() {
    currentUser = null;
    showToast('Sesión cerrada correctamente', 'info');
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1000);
}

// ============================================
// NAVEGACIÓN Y UI
// ============================================

function initNavigation() {
    // Toggle sidebar en móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Cerrar sidebar al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (sidebar && sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // Notificaciones
    const notificationsBtn = document.getElementById('notificationsBtn');
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', () => {
            showToast('No tienes notificaciones nuevas', 'info');
        });
    }
}

// ============================================
// DASHBOARD
// ============================================

function initDashboard() {
    // Animar números de estadísticas
    animateNumbers();
    
    // Inicializar gráficas (simuladas)
    initCharts();
}

function animateNumbers() {
    const statValues = document.querySelectorAll('.stat-info p');
    statValues.forEach(el => {
        const finalValue = parseInt(el.textContent.replace(/[^0-9]/g, ''));
        if (!isNaN(finalValue)) {
            let currentValue = 0;
            const increment = finalValue / 30;
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                el.textContent = formatMoney(Math.floor(currentValue));
            }, 30);
        }
    });
}

function initCharts() {
    // Las gráficas se mostrarán como placeholders visuales
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
        container.innerHTML = `
            <i>📊</i>
            <p>Gráfica de datos</p>
        `;
    });
}

// ============================================
// POS - PUNTO DE VENTA
// ============================================

function initPOS() {
    renderProducts();
    renderCart();
    
    // Filtros de categoría
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            renderProducts(category);
        });
    });

    // Botón de cancelar
    const cancelBtn = document.getElementById('cancelSale');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (db.carrito.length > 0) {
                if (confirm('¿Está seguro de cancelar la venta?')) {
                    db.carrito = [];
                    renderCart();
                    showToast('Venta cancelada', 'info');
                }
            }
        });
    }

    // Botón de procesar pago
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', processPayment);
    }

    // Botón de aplicar descuento
    const discountBtn = document.getElementById('applyDiscount');
    if (discountBtn) {
        discountBtn.addEventListener('click', () => {
            const discount = prompt('Ingrese el porcentaje de descuento:');
            if (discount && !isNaN(discount)) {
                showToast(`Descuento del ${discount}% aplicado`, 'success');
            }
        });
    }
}

function renderProducts(category = 'todos') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered = category === 'todos' 
        ? db.productos 
        : db.productos.filter(p => p.categoria === category);

    grid.innerHTML = filtered.map(product => `
        <div class="product-card" onclick="addToCart(${product.id})">
            <div class="product-image">${product.imagen}</div>
            <div class="product-info">
                <h4>${product.nombre}</h4>
                <p>${product.marca} - ${product.talla}</p>
                <div class="product-price">${formatMoney(product.precio)}</div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = db.productos.find(p => p.id === productId);
    if (!product) return;

    const existingItem = db.carrito.find(item => item.id === productId);
    if (existingItem) {
        existingItem.cantidad++;
    } else {
        db.carrito.push({
            id: product.id,
            nombre: product.nombre,
            precio: product.precio,
            imagen: product.imagen,
            cantidad: 1
        });
    }
    
    renderCart();
    showToast(`${product.nombre} agregado al carrito`, 'success');
}

function removeFromCart(productId) {
    db.carrito = db.carrito.filter(item => item.id !== productId);
    renderCart();
}

function updateQuantity(productId, change) {
    const item = db.carrito.find(i => i.id === productId);
    if (item) {
        item.cantidad += change;
        if (item.cantidad <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
        }
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (db.carrito.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center" style="padding: 40px; color: var(--gray);">
                <i style="font-size: 48px;">🛒</i>
                <p style="margin-top: 16px;">El carrito está vacío</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = db.carrito.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.imagen}</div>
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p>${formatMoney(item.precio)}</p>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.cantidad}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-price">${formatMoney(item.precio * item.cantidad)}</div>
            </div>
        `).join('');
    }

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = db.carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const isv = subtotal * 0.15;
    const total = subtotal + isv;

    const subtotalEl = document.getElementById('cartSubtotal');
    const isvEl = document.getElementById('cartISV');
    const totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
    if (isvEl) isvEl.textContent = formatMoney(isv);
    if (totalEl) totalEl.textContent = formatMoney(total);
}

function processPayment() {
    if (db.carrito.length === 0) {
        showToast('El carrito está vacío', 'error');
        return;
    }

    const total = db.carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0) * 1.15;
    
    // Simular modal de pago
    const metodoPago = prompt(`Total a pagar: ${formatMoney(total)}\n\nSeleccione método de pago:\n1. Efectivo\n2. Tarjeta\n3. Transferencia`);
    
    if (metodoPago) {
        // Crear venta
        const venta = {
            id: generateId('V'),
            fecha: new Date().toISOString().split('T')[0],
            cliente: 'Cliente General',
            total: total,
            cajero: currentUser?.nombre || 'Juan Pérez',
            estado: 'Completada'
        };
        db.ventas.unshift(venta);

        // Crear factura
        const factura = {
            id: generateId('F'),
            cai: '123456-789012-345678-901234-567890-' + Math.floor(Math.random() * 99),
            rtn: 'CF',
            fecha: new Date().toISOString().split('T')[0],
            cliente: 'Consumidor Final',
            total: total,
            estado: 'Emitida'
        };
        db.facturas.unshift(factura);

        // Limpiar carrito
        db.carrito = [];
        renderCart();

        showToast('¡Venta procesada exitosamente!', 'success');
        
        setTimeout(() => {
            alert(`FACTURA GENERADA\n\nNº: ${factura.id}\nCAI: ${factura.cai}\nTotal: ${formatMoney(total)}\n\n¡Gracias por su compra!`);
        }, 500);
    }
}

// ============================================
// INVENTARIO
// ============================================

function initInventory() {
    renderInventoryTable();
    
    // Filtros
    const categoryFilter = document.getElementById('categoryFilter');
    const stockFilter = document.getElementById('stockFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => filterInventory());
    }
    if (stockFilter) {
        stockFilter.addEventListener('change', () => filterInventory());
    }

    // Botón nuevo producto
    const newProductBtn = document.getElementById('newProductBtn');
    if (newProductBtn) {
        newProductBtn.addEventListener('click', () => {
            openModal('productModal');
        });
    }

    // Botón ingreso masivo
    const bulkEntryBtn = document.getElementById('bulkEntryBtn');
    if (bulkEntryBtn) {
        bulkEntryBtn.addEventListener('click', () => {
            openModal('bulkEntryModal');
        });
    }

    // Formulario de producto
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
    }
}

function renderInventoryTable(products = db.productos) {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;

    tbody.innerHTML = products.map(product => {
        const stockPercent = (product.stock / (product.minimo * 3)) * 100;
        let stockClass = 'high';
        if (stockPercent < 30) stockClass = 'low';
        else if (stockPercent < 60) stockClass = 'medium';

        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div class="product-thumbnail">${product.imagen}</div>
                        <div>
                            <div style="font-weight: 600;">${product.nombre}</div>
                            <div style="font-size: 12px; color: var(--gray);">${product.categoria}</div>
                        </div>
                    </div>
                </td>
                <td>${product.marca}</td>
                <td>${product.talla}</td>
                <td>${product.color}</td>
                <td>${formatMoney(product.precio)}</td>
                <td>
                    <div class="stock-indicator">
                        <div class="stock-bar">
                            <div class="stock-bar-fill ${stockClass}" style="width: ${Math.min(stockPercent, 100)}%"></div>
                        </div>
                        <span>${product.stock}</span>
                    </div>
                </td>
                <td>
                    <span class="badge-status ${product.stock <= product.minimo ? 'badge-danger' : 'badge-success'}">
                        ${product.stock <= product.minimo ? 'Bajo Stock' : 'Disponible'}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editProduct(${product.id})">
                        ✏️
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">
                        🗑️
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function filterInventory() {
    const category = document.getElementById('categoryFilter')?.value;
    const stock = document.getElementById('stockFilter')?.value;

    let filtered = [...db.productos];

    if (category) {
        filtered = filtered.filter(p => p.categoria === category);
    }

    if (stock === 'bajo') {
        filtered = filtered.filter(p => p.stock <= p.minimo);
    } else if (stock === 'alto') {
        filtered = filtered.filter(p => p.stock > p.minimo);
    }

    renderInventoryTable(filtered);
}

function saveProduct() {
    const nombre = document.getElementById('productName').value;
    const categoria = document.getElementById('productCategory').value;
    const precio = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const minimo = parseInt(document.getElementById('productMin').value);

    const newProduct = {
        id: db.productos.length + 1,
        nombre,
        categoria,
        talla: 'M',
        color: 'Varios',
        marca: 'Nueva',
        precio,
        stock,
        minimo,
        imagen: '👕'
    };

    db.productos.push(newProduct);
    renderInventoryTable();
    closeModal('productModal');
    showToast('Producto guardado exitosamente', 'success');
}

function editProduct(id) {
    const product = db.productos.find(p => p.id === id);
    if (product) {
        document.getElementById('productName').value = product.nombre;
        document.getElementById('productCategory').value = product.categoria;
        document.getElementById('productPrice').value = product.precio;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productMin').value = product.minimo;
        openModal('productModal');
    }
}

function deleteProduct(id) {
    if (confirm('¿Está seguro de eliminar este producto?')) {
        db.productos = db.productos.filter(p => p.id !== id);
        renderInventoryTable();
        showToast('Producto eliminado', 'success');
    }
}

// ============================================
// FACTURACIÓN
// ============================================

function initInvoicing() {
    renderInvoicesTable();
    
    // Botón nueva factura
    const newInvoiceBtn = document.getElementById('newInvoiceBtn');
    if (newInvoiceBtn) {
        newInvoiceBtn.addEventListener('click', () => {
            openModal('invoiceModal');
        });
    }

    // Botón nota de crédito
    const creditNoteBtn = document.getElementById('creditNoteBtn');
    if (creditNoteBtn) {
        creditNoteBtn.addEventListener('click', () => {
            const facturaId = prompt('Ingrese el número de factura:');
            if (facturaId) {
                showToast(`Nota de crédito generada para ${facturaId}`, 'success');
            }
        });
    }
}

function renderInvoicesTable() {
    const tbody = document.getElementById('invoicesTableBody');
    if (!tbody) return;

    tbody.innerHTML = db.facturas.map(factura => `
        <tr>
            <td><strong>${factura.id}</strong></td>
            <td>${factura.cai}</td>
            <td>${factura.rtn}</td>
            <td>${formatDate(factura.fecha)}</td>
            <td>${factura.cliente}</td>
            <td>${formatMoney(factura.total)}</td>
            <td>
                <span class="badge-status badge-success">${factura.estado}</span>
            </td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="viewInvoice('${factura.id}')">
                    👁️
                </button>
                <button class="btn btn-sm btn-primary" onclick="printInvoice('${factura.id}')">
                    🖨️
                </button>
            </td>
        </tr>
    `).join('');
}

function viewInvoice(id) {
    const factura = db.facturas.find(f => f.id === id);
    if (factura) {
        alert(`FACTURA ${factura.id}\n\nCAI: ${factura.cai}\nRTN: ${factura.rtn}\nFecha: ${formatDate(factura.fecha)}\nCliente: ${factura.cliente}\nTotal: ${formatMoney(factura.total)}`);
    }
}

function printInvoice(id) {
    showToast('Enviando a impresora...', 'info');
}

// ============================================
// USUARIOS
// ============================================

function initUsers() {
    renderUsersTable();
    
    // Botón nuevo usuario
    const newUserBtn = document.getElementById('newUserBtn');
    if (newUserBtn) {
        newUserBtn.addEventListener('click', () => {
            openModal('userModal');
        });
    }

    // Formulario de usuario
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveUser();
        });
    }
}

function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    tbody.innerHTML = db.usuarios.map(user => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div class="user-avatar" style="width: 40px; height: 40px; font-size: 14px;">
                        ${user.nombre.charAt(0)}
                    </div>
                    <div>
                        <div style="font-weight: 600;">${user.nombre}</div>
                        <div style="font-size: 12px; color: var(--gray);">${user.email}</div>
                    </div>
                </div>
            </td>
            <td><span class="badge-status badge-info">${user.rol}</span></td>
            <td>
                <span class="badge-status ${user.activo ? 'badge-success' : 'badge-danger'}">
                    ${user.activo ? 'Activo' : 'Inactivo'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="editUser(${user.id})">
                    ✏️
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
                    🗑️
                </button>
            </td>
        </tr>
    `).join('');
}

function saveUser() {
    const nombre = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const rol = document.getElementById('userRole').value;

    const newUser = {
        id: db.usuarios.length + 1,
        nombre,
        email,
        rol,
        activo: true
    };

    db.usuarios.push(newUser);
    renderUsersTable();
    closeModal('userModal');
    showToast('Usuario creado exitosamente', 'success');
}

function editUser(id) {
    const user = db.usuarios.find(u => u.id === id);
    if (user) {
        document.getElementById('userName').value = user.nombre;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userRole').value = user.rol;
        openModal('userModal');
    }
}

function deleteUser(id) {
    if (confirm('¿Está seguro de eliminar este usuario?')) {
        db.usuarios = db.usuarios.filter(u => u.id !== id);
        renderUsersTable();
        showToast('Usuario eliminado', 'success');
    }
}

// ============================================
// REPORTES
// ============================================

function initReports() {
    // Botones de exportar
    const exportPdfBtn = document.getElementById('exportPdfBtn');
    const exportExcelBtn = document.getElementById('exportExcelBtn');

    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', () => {
            showToast('Exportando a PDF...', 'info');
            setTimeout(() => {
                showToast('Reporte PDF descargado', 'success');
            }, 1500);
        });
    }

    if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', () => {
            showToast('Exportando a Excel...', 'info');
            setTimeout(() => {
                showToast('Reporte Excel descargado', 'success');
            }, 1500);
        });
    }

    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(tab)?.classList.add('active');
        });
    });
}

// ============================================
// SUCURSALES
// ============================================

function initBranches() {
    renderBranchesTable();
    
    const newBranchBtn = document.getElementById('newBranchBtn');
    if (newBranchBtn) {
        newBranchBtn.addEventListener('click', () => {
            openModal('branchModal');
        });
    }
}

function renderBranchesTable() {
    const tbody = document.getElementById('branchesTableBody');
    if (!tbody) return;

    tbody.innerHTML = db.sucursales.map(sucursal => `
        <tr>
            <td><strong>${sucursal.nombre}</strong></td>
            <td>${sucursal.direccion}</td>
            <td>${sucursal.telefono}</td>
            <td>
                <span class="badge-status ${sucursal.activa ? 'badge-success' : 'badge-danger'}">
                    ${sucursal.activa ? 'Activa' : 'Inactiva'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-secondary">✏️</button>
                <button class="btn btn-sm btn-primary">📊</button>
            </td>
        </tr>
    `).join('');
}

// ============================================
// MODALES
// ============================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

function initModals() {
    // Cerrar modal al hacer clic fuera
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // Botones de cerrar
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-overlay').classList.remove('active');
        });
    });
}

// ============================================
// E-COMMERCE
// ============================================

function initEcommerce() {
    renderCatalog();
    
    // Filtros del catálogo
    const catalogFilters = document.querySelectorAll('.catalog-filter');
    catalogFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            catalogFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            const category = filter.dataset.category;
            renderCatalog(category);
        });
    });
}

function renderCatalog(category = 'todos') {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const filtered = category === 'todos' 
        ? db.productos 
        : db.productos.filter(p => p.categoria === category);

    grid.innerHTML = filtered.map(product => `
        <div class="catalog-card">
            <div class="catalog-image">
                ${product.imagen}
                ${product.stock <= product.minimo ? '<span class="catalog-badge">¡Últimas!</span>' : ''}
            </div>
            <div class="catalog-info">
                <h4>${product.nombre}</h4>
                <p>${product.marca} - ${product.talla}</p>
                <div class="catalog-price">
                    <span>${formatMoney(product.precio)}</span>
                    <button class="btn btn-primary btn-sm" onclick="addToCartEcommerce(${product.id})">
                        Agregar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCartEcommerce(productId) {
    const product = db.productos.find(p => p.id === productId);
    if (product) {
        showToast(`${product.nombre} agregado al carrito`, 'success');
        
        // Actualizar contador del carrito
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = parseInt(cartCount.textContent) + 1;
        }
    }
}

// ============================================
// INICIALIZACIÓN GENERAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar según la página actual
    const path = window.location.pathname;
    
    initNavigation();
    initModals();
    initLogin();
    
    if (path.includes('dashboard')) {
        initDashboard();
    } else if (path.includes('pos')) {
        initPOS();
    } else if (path.includes('inventory')) {
        initInventory();
    } else if (path.includes('invoicing')) {
        initInvoicing();
    } else if (path.includes('users')) {
        initUsers();
    } else if (path.includes('reports')) {
        initReports();
    } else if (path.includes('branches')) {
        initBranches();
    } else if (path.includes('ecommerce')) {
        initEcommerce();
    }
});

// Exponer funciones globales para los onclick
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.viewInvoice = viewInvoice;
window.printInvoice = printInvoice;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.openModal = openModal;
window.closeModal = closeModal;
window.addToCartEcommerce = addToCartEcommerce;
