# Moneros - Gorras Personalizadas

## Descripción del Proyecto
Sitio web de venta de gorras personalizadas para Moneros, fabricantes ubicados en Compostela, Nayarit, México. El sitio presenta un diseño moderno tipo carousel con Bootstrap 5, destacando los productos y servicios de la empresa.

## 🎯 Características Implementadas

### ✅ Completadas
- [x] **Página principal con carousel hero** - 3 slides rotatorios con información clave
- [x] **Navegación responsiva** - Navbar con menú móvil colapsable
- [x] **Sección de características** - 3 tarjetas destacando ventajas competitivas
- [x] **Catálogo de productos** - 3 estilos de gorras con imágenes descargadas
- [x] **Sección de contacto** - Información de ubicación y contacto
- [x] **Footer completo** - Con enlaces a redes sociales
- [x] **Diseño responsivo** - Optimizado para móviles, tablets y escritorio
- [x] **Animaciones CSS** - Efectos hover y transiciones suaves
- [x] **JavaScript interactivo** - Scroll suave y navegación activa

### 📋 Pendientes
- [ ] Integración con WhatsApp Business API
- [ ] Formulario de cotización funcional
- [ ] Galería ampliada de productos
- [ ] Sistema de carrito de compras
- [ ] Panel de administración

## 🌐 URLs del Proyecto

### Desarrollo (Sandbox)
- **URL Actual**: https://3000-iv6fvwq8xxfeehvt4iofv-d0b9e1e2.sandbox.novita.ai
- **Puerto Local**: 3000

### Producción
- **URL**: Pendiente de despliegue en Cloudflare Pages
- **Dominio Sugerido**: moneros.pages.dev (o personalizado)

## 📊 Estructura de Datos

### Modelos de Productos
```typescript
{
  nombre: string;          // "Gorras Trucker"
  descripcion: string;     // Descripción del producto
  caracteristicas: [];     // Array de características
  imagen: string;          // Ruta de la imagen
}
```

### Información de la Empresa
- **Nombre**: Moneros
- **Ubicación**: Compostela, Nayarit, México
- **Eslogan**: "Tu pones la idea, nosotros te la ponemos en la cabeza"
- **Servicios**: Diseños propios y personalizados
- **Capacidad**: De 1 hasta 100 gorras por pedido

### Servicios de Almacenamiento
- **Actualmente**: Archivos estáticos en `/public/static/`
- **Recomendado para futuro**: 
  - Cloudflare R2 para imágenes de productos
  - Cloudflare D1 para catálogo y pedidos

## 👤 Guía de Usuario

### Para Visitantes
1. **Navegar por el sitio**: Usa el menú superior para ir a diferentes secciones
2. **Ver productos**: Scroll hacia abajo o haz clic en "Ver Productos"
3. **Conocer la empresa**: Sección "Nosotros" con ventajas competitivas
4. **Contactar**: Información de ubicación y próximamente WhatsApp directo

### Para Clientes
1. **Explorar estilos**: Revisa los 3 estilos principales de gorras
2. **Personalización**: Contacta directamente para diseños personalizados
3. **Cotizaciones**: Próximamente formulario de cotización en línea
4. **Pedidos**: Flexible de 1 a 100 unidades

## 🚀 Despliegue

### Estado Actual
- ✅ **Desarrollo Local**: Activo en sandbox
- ⏳ **Producción**: Pendiente de despliegue

### Tecnologías Utilizadas
- **Framework**: Hono v4.10.5
- **Frontend**: Bootstrap 5.0.2 (CDN)
- **Iconos**: Font Awesome 6.4.0 (CDN)
- **Plataforma**: Cloudflare Pages (preparado)
- **Build Tool**: Vite 6.3.5
- **Servidor Dev**: Wrangler 4.4.0

### Comandos Disponibles
```bash
# Desarrollo
npm run dev              # Servidor Vite local
npm run dev:sandbox      # Wrangler pages dev

# Producción
npm run build            # Construir proyecto
npm run deploy           # Desplegar a Cloudflare Pages
npm run deploy:prod      # Desplegar con nombre de proyecto

# Utilidades
npm run clean-port       # Limpiar puerto 3000
npm run test             # Probar servidor local
```

## 📁 Estructura del Proyecto
```
moneros/
├── src/
│   ├── index.tsx        # Aplicación principal Hono
│   └── renderer.tsx     # Template HTML con Bootstrap
├── public/
│   └── static/
│       ├── gorra1.png   # Gorra trucker blanco/negro
│       ├── gorra2.png   # Gorra con parche cuero
│       ├── gorra3.png   # Gorra azul/beige
│       ├── style.css    # Estilos personalizados
│       └── app.js       # JavaScript interactivo
├── dist/                # Build de producción (auto-generado)
├── ecosystem.config.cjs # Configuración PM2
├── wrangler.jsonc       # Configuración Cloudflare
├── package.json         # Dependencias y scripts
└── README.md           # Este archivo
```

## 🔄 Próximos Pasos Recomendados

1. **Desplegar a Cloudflare Pages**
   ```bash
   npm run deploy:prod
   ```

2. **Integrar WhatsApp Business**
   - Añadir botón flotante de WhatsApp
   - Mensajes predefinidos para cotizaciones

3. **Ampliar Catálogo**
   - Añadir más imágenes de productos
   - Crear sistema de variantes (colores, tamaños)

4. **Formulario de Contacto**
   - Implementar formulario funcional
   - Integrar con email o CRM

5. **Sistema de Cotizaciones**
   - Formulario de pedidos personalizados
   - Calculadora de precios por volumen

## 📞 Información de Contacto

- **Ubicación**: Compostela, Nayarit, México
- **Empresa**: Moneros
- **Servicios**: Fabricación de gorras personalizadas
- **Envíos**: A toda la República Mexicana

## 📝 Notas de Desarrollo

- **Última actualización**: 2025-11-14
- **Versión**: 1.0.0
- **Estado**: Desarrollo completado, listo para producción
- **PM2 Process**: moneros (PID: 1072)

---

**Desarrollado con Hono + Cloudflare Pages**
