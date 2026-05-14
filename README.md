# Imprenta Virtual - App de Gestión y Cotización

Esta es una aplicación web enfocada en móviles diseñada para negocios de imprenta. Permite a los clientes cotizar servicios en tiempo real y a los administradores gestionar precios e inventario.

## 🚀 Características
- **Cotizador Inteligente**: Diferentes lógicas para Venta Rápida (cantidad) y Gran Formato (m²).
- **Multiplicador de Urgencia**: Aplicación automática de recargos para servicios de "Entrega Rápida".
- **Panel de Administración**: Protegido por contraseña (`admin123`).
- **Integración con WhatsApp**: Envío automático de resumen de pedido al dueño.
- **Diseño Premium**: Interfaz moderna en azul marino y verde esmeralda con efectos de desenfoque y animaciones fluidas.

## 🛠️ Tecnologías
- HTML5 Semántico
- CSS3 (Tailwind CSS + Custom Glassmorphism)
- JavaScript Vanilla (SPA Pattern)
- Lucide Icons
- LocalStorage para persistencia de datos

## 📂 Estructura de Archivos
- `index.html`: Estructura base y navegación.
- `style.css`: Estilos personalizados y animaciones.
- `app.js`: Lógica de negocio, ruteo y gestión de estado.

## 🔑 Acceso Administrativo
Para acceder al panel de control:
1. Haz clic en el icono de engranaje (configuración) en la esquina superior derecha.
2. Ingresa la contraseña: `admin123`
3. Desde ahí podrás modificar precios, activar/desactivar productos y ajustar el porcentaje de urgencia.
