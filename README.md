# FilterFlix - Editor de Filtros de Fotos

Replica de Aplicación móvil - FilterFlix (construida en React, Vite y Tailwind CSS)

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