# bookings_web

Interfaz web para la gestión de reservas del sistema Booking API REST.

Este proyecto permite visualizar hoteles, crear reservas y consultar los detalles de cada una, incluyendo huéspedes y códigos QR para check-in.

---

## 📦 Requisitos previos

Antes de iniciar el proyecto necesitas instalar:

### 1. **Node.js**  
Descargar desde:  
https://nodejs.org/

Versión recomendada: **18.x o superior**

### 2. **npm** (incluido con Node.js)  
Verificar instalación:
```
npm -v
```

### 3. **Instalar `serve`** (opcional, para servir los HTML estáticos)
```
npm install -g serve
```

---

## Instalación del proyecto

Clona el repositorio:

```
git clone https://github.com/noeliaquintela/bookings_web
cd bookings_web
```

Instala las dependencias:

```
npm install
```

---

## Cómo arrancar el servidor web

Este proyecto sirve páginas HTML estáticas desde la carpeta **public** usando un pequeño servidor Node.js.

### **Modo desarrollo**
```
npm run dev
```

Esto iniciará el servidor con nodemon, recargando cuando el código cambie.

El servidor quedará accesible en:  
**http://localhost:3000**

### ✔️ **Modo producción**
```
npm start
```

Esto ejecuta `node server.js` sin recarga automática.

---

## Estructura del proyecto

```
bookings_web/
│
├── public/
│   ├── index.html
│   ├── crear_reserva.html
│   ├── reserva_detalle.html
├── server.js     → servidor estático
├── package.json
└── README.md
```

---

## 🔧 Configuración adicional

### Conexión con la API REST

La web está configurada para conectarse a tu API REST desde:

```
http://localhost:3004
```

Asegúrate de que:

✔️ el backend está arrancado  
✔️ la BD MySQL está creada con el script del repositorio *bookings_APIREST*  
✔️ la configuración de conexión está correctamente definida en su `connections.js`

---

## Comprobación

Una vez levantado:

1. Abre **http://localhost:3000**
2. Selecciona un hotel  
3. Comprueba que carga las reservas  
4. Haz clic en una reserva para ver su detalle  
5. Crea una reserva nueva desde el formulario

---

