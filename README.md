# FilterFlix - Editor de Filtros de Fotos

Replica de Aplicación móvil - FilterFlix (construida en React, Vite y Tailwind CSS)

## Imágenes de referencia

### Pantalla de Onboarding
<table>
  <tr>
    <td align="center"><b>Original</b></td>
    <td align="center"><b>Réplica</b></td>
  </tr>
  <tr>
    <td><img src="test-img/original-1.jpeg" width="300"/></td>
    <td><img src="test-img/prueba-1.png" width="300"/></td>
  </tr>
</table>

### Editor de Filtros
<table>
  <tr>
    <td align="center"><b>Original</b></td>
    <td align="center"><b>Réplica</b></td>
  </tr>
  <tr>
    <td><img src="test-img/original-2.jpeg" width="300"/></td>
    <td><img src="test-img/prueba-2.png" width="300"/></td>
  </tr>
</table>

### Panel de Ajustes
<table>
  <tr>
    <td align="center"><b>Original</b></td>
    <td align="center"><b>Réplica</b></td>
  </tr>
  <tr>
    <td><img src="test-img/original-3.jpeg" width="300"/></td>
    <td><img src="test-img/prueba-3.png" width="300"/></td>
  </tr>
</table>

### Modal de Exportación
<table>
  <tr>
    <td align="center"><b>Original</b></td>
    <td align="center"><b>Réplica</b></td>
  </tr>
  <tr>
    <td><img src="test-img/original-4.jpeg" width="300"/></td>
    <td><img src="test-img/prueba-4.png" width="300"/></td>
  </tr>
</table>

## Instalación y Uso

```bash
# Clonar el repositorio
git clone <url-repositorio>
cd filterflix-pt

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción (opcional)
npm run build

# Previsualizar build de producción (opcional)
npm run preview
```

La aplicación estará disponible en `http://localhost:5173`

## Tecnologías

- **React 19** - Framework UI
- **Vite 7** - Build tool ultrarrápido
- **Tailwind CSS 3** - Styling utilitario
- **React Router DOM 6** - Navegación SPA
- **React Icons** - Iconos Material Design
- **React Toastify** - Notificaciones toast

## Estructura del Proyecto

```
src/
├── components/
│   ├── ui/             # Componentes reutilizables
│   ├── editor/         # Componentes del editor
│   └── onboarding/     # Componentes de bienvenida
├── context/            # Estado global (EditorContext)
├── data/               # Datos JSON (filters.json)
├── pages/              # Páginas principales
└── routes/             # Configuración de rutas
```