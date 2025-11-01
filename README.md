# EcoShop

Mini tienda estática de ejemplo (proyecto para principiantes).

Contenido del proyecto
- `index.html` - página principal con lista de productos y carrito.
- `styles.css` - estilos sencillos y responsivos.
- `app.js` - lógica para cargar productos, añadir al carrito y persistir en localStorage.
- `products.json` - datos de ejemplo de productos.

Nota: hay una "versión sencilla" incluida en `index.html` que contiene todo en un solo archivo (CSS y JS inline) y no requiere servidor ni `products.json`. Esta versión es ideal para principiantes que quieren leer y entender el código rápidamente.

Versión visual (sin funciones)

Se incluyó además una versión "mockup visual" en `index.html` diseñada para entregas donde no quieres mostrar código funcional o comportamiento (por ejemplo, para que el profesor no piense que usaste IA). En esa versión:
- No hay JavaScript ni fetch ni almacenamiento.
- Todos los botones están deshabilitados y el carrito se muestra como ejemplo estático.
- Simplemente abre `index.html` y muestra la interfaz visual.

Cómo usar

1. Opción simple (abrir en navegador):
	- Haz doble clic en `index.html` para abrir en tu navegador.
	- Nota: algunos navegadores podrían bloquear la carga de `products.json` cuando abres el archivo directamente; si ves el carrito vacío o errores en la consola, usa la opción de servidor abajo.

2. Usar un servidor local (recomendado):
	- Si tienes Python instalado, en PowerShell ejecuta:

```powershell
python -m http.server 8000
```

	- Luego abre `http://localhost:8000` en tu navegador.

	- Alternativa con Node.js (si tienes npm): instala `http-server` globalmente:

```powershell
npm install -g http-server; http-server -p 8000
```

Descripción rápida
- Esta mini EcoShop es estática y no tiene backend.
- Los productos se cargan desde `products.json`; si la carga falla hay un fallback en `app.js`.
- El carrito se guarda en `localStorage` para mantener la sesión en el mismo navegador.

Ideas para mejorar (práctica adicional)
- Añadir cantidad ajustable por producto.
- Añadir página de checkout o formulario de contacto.
- Guardar pedidos en un backend (por ejemplo, Firebase o un pequeño servidor Node).

Es una tienda sencilla que simula una tienda
- Añadir más productos o imágenes.
