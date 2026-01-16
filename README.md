# 🎬 Buscador de Películas - React

Una aplicación web interactiva para buscar y explorar películas usando la API de OMDb (Open Movie Database). Desarrollada con React y Vite para una experiencia de usuario rápida y fluida.

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## 📋 Descripción

Este buscador de películas permite a los usuarios encontrar información detallada sobre sus películas favoritas de manera rápida e intuitiva. La aplicación consume la API de OMDb para proporcionar datos actualizados sobre títulos, años de lanzamiento, pósters y más información cinematográfica.

## ✨ Características

- 🔎 **Búsqueda en tiempo real** - Encuentra películas mientras escribes
- 🎯 **Resultados precisos** - Información detallada de cada película
- 🖼️ **Pósters de alta calidad** - Visualización de carátulas originales
- 📱 **Diseño responsive** - Funciona perfectamente en móviles, tablets y desktop
- ⚡ **Interfaz rápida** - Gracias a Vite y React
- 🎨 **UI moderna y atractiva** - Experiencia de usuario optimizada
- 🌐 **Base de datos extensa** - Acceso a miles de películas de todo el mundo

## 🛠️ Tecnologías Utilizadas

- **React 18.x** - Librería de JavaScript para construir interfaces de usuario
- **Vite** - Build tool y servidor de desarrollo de nueva generación
- **OMDb API** - API de películas y series
- **CSS3** - Estilos modernos y responsive design
- **ESLint** - Herramienta de linting para mantener código limpio
- **JavaScript ES6+** - Sintaxis moderna de JavaScript

## 🚀 Instalación y Uso

### Prerrequisitos

Asegúrate de tener instalado:
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clona el repositorio:**
```bash
git clone https://github.com/Emiliano-DG/buscador-peliculas-react.git
cd buscador-peliculas-react
```

2. **Instala las dependencias:**
```bash
npm install
```

3. **Configura tu API Key:**
   - Regístrate gratis en [OMDb API](http://www.omdbapi.com/apikey.aspx)
   - Crea un archivo `.env` en la raíz del proyecto
   - Agrega tu API Key:
   ```
   VITE_OMDB_API_KEY=tu_api_key_aqui
   ```

4. **Inicia el servidor de desarrollo:**
```bash
npm run dev
```

5. **Abre tu navegador:**
   - Visita `http://localhost:5173`
   - ¡Comienza a buscar películas!

## 📦 Scripts Disponibles

```bash
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Crea la versión optimizada para producción
npm run preview      # Previsualiza la build de producción
npm run lint         # Ejecuta ESLint para revisar el código
```

## 📂 Estructura del Proyecto

```
buscador-peliculas-react/
├── src/
│   ├── components/         # Componentes React reutilizables
│   │   ├── MovieCard.jsx   # Tarjeta individual de película
│   │   ├── SearchBar.jsx   # Barra de búsqueda
│   │   └── MovieList.jsx   # Lista de resultados
│   ├── hooks/              # Custom hooks
│   ├── services/           # Servicios para API calls
│   ├── assets/             # Imágenes y recursos estáticos
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos del componente principal
│   ├── main.jsx            # Punto de entrada de la aplicación
│   └── index.css           # Estilos globales
├── public/                 # Archivos públicos estáticos
├── index.html              # HTML base
├── vite.config.js          # Configuración de Vite
├── eslint.config.js        # Configuración de ESLint
├── package.json            # Dependencias y scripts
└── README.md               # Documentación del proyecto
```

## 🎯 Funcionalidades Principales

### 🔍 Búsqueda Inteligente
Los usuarios pueden buscar películas por título. El sistema filtra y muestra resultados relevantes de forma dinámica.

### 📊 Información Detallada
Cada resultado muestra:
- Título de la película
- Año de lanzamiento
- Póster oficial
- Tipo de contenido (película, serie, etc.)

### 🎨 Interfaz Intuitiva
Diseño limpio y moderno que facilita la navegación y mejora la experiencia del usuario.

## 🌐 API Utilizada

Este proyecto utiliza [OMDb API](http://www.omdbapi.com/) para obtener información de películas. La API proporciona:
- Búsqueda por título
- Información detallada de películas
- Pósters y artwork
- Calificaciones y reseñas

## 🔧 Personalización

Puedes personalizar fácilmente:
- Colores y temas en `src/index.css`
- Componentes visuales en la carpeta `src/components`
- Lógica de búsqueda en los hooks personalizados

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres mejorar este proyecto:

1. Haz un Fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

## 🐛 Reporte de Bugs

Si encuentras algún bug o tienes sugerencias, por favor abre un [issue](https://github.com/Emiliano-DG/buscador-peliculas-react/issues).

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

## 👤 Autor

**Emiliano DG**

- GitHub: [@Emiliano-DG](https://github.com/Emiliano-DG)
- Portfolio: [Ver más proyectos](https://github.com/Emiliano-DG?tab=repositories)

## 🙏 Agradecimientos

- [OMDb API](http://www.omdbapi.com/) por proporcionar acceso gratuito a su base de datos
- [Vite](https://vitejs.dev/) por el increíble tooling y velocidad
- [React](https://react.dev/) por la potente librería de UI
- Comunidad de desarrolladores por el apoyo y recursos

## 📸 Screenshots

> *Agrega capturas de pantalla de tu aplicación aquí para mostrar el diseño y funcionalidades*

---

⭐ **Si este proyecto te resultó útil, no olvides darle una estrella en GitHub!**

💡 **¿Tienes ideas para mejorar el proyecto?** ¡Abre un issue o envía un pull request!
