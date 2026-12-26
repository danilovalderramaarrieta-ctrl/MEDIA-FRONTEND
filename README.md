# Frontend del catálogo audiovisual (Media)

Aplicación web en **React** para administrar un catálogo audiovisual: listar, crear, editar y eliminar títulos, y gestionar sus géneros, directores, productoras y tipos.

Consume la API de [Backend-Media](https://github.com/danilovalderramaarrieta-ctrl/Backend-Media).

## Tecnologías

- React 18 y React Router
- Axios para las peticiones al API
- SweetAlert2 para mensajes y confirmaciones
- Moment.js para fechas

## Puesta en marcha

```bash
git clone https://github.com/danilovalderramaarrieta-ctrl/MEDIA-FRONTEND.git
cd MEDIA-FRONTEND
npm install
cp .env.example .env   # REACT_APP_API_URL = dirección del backend
npm start
```

La aplicación abre en `http://localhost:3000`. Para generar la versión de producción: `npm run build`.

## Estructura

- `src/components/`: vistas de media, director, género, productora y tipo
- `src/services/`: llamadas al API por recurso
- `src/helper/axios-config.js`: configuración de Axios

## Autor

Danilo Antonio Valderrama Arrieta — Tecnólogo en Desarrollo de Software (IU Digital de Antioquia).
