# BITACORA DEL PROYECTO

# HERRAMIENTAS DEL BACK

Gestor: mysql - mariaDB

express: framework de node.js => gestionar APIS usando protocolo HTTP
node.js: stamdalone - instalado en mi pc --> en consola: node -v
nodemon: plugin para usar en desarrollo - no se usa en producción
mysql2: gestionar las interacciones con la db - orm (sequelize)
cors: plugin para la gestión de CORS
.env: variables globales del proyecto (credenciales, rutas)

# HERRAMIENTAS DEL FRONT

CSS: framework Bootstrap5
Bundler: Vite -- (webpack)
vanilla JS

# PASO A PASO BACKEND

- Inicializar el proyecto con Node.js - npm init
- Instalar los paquetes requeridos - npm install nodemon mysql2 cors env express
- Configurar el control de versiones del código: crear el .gitignore
- Iniciar el seguimiento del repositorio: git init, git add .
- Creamos el repo en la nube: GitHub
- Conectamos el repo de la nube con el repo local: git remote add https://github.com/Angel121954/proyecto_interpolice
- Hacemos la primer actualización local y remota
  local: git commit . -m "Inicio del proyecto"
  remota: git push -u origin master
- Revisión del package.json: verificamos las dependencias
- Modificamos el package para ejecución del proyecto
  "start": "node index.js",
  "dev": "nodemon index.js",
## Codificación del proyecto
- Crear el archivo principal: index.js
- Configurar los plugins: nodemon, cors, hacer la primer prueba
npm run dev (modo desarrollador) npm start (modo producción)

## Creación del modulo a la base de datos

- Importamos la librería mysql2 y hacemos la conexión de acuerdo al código

# Codificación del código
