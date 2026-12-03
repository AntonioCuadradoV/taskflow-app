# TaskFlow

Aplicación móvil de gestión de tareas desarrollada con React Native, Expo, Redux Toolkit y Firebase.

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Redux](https://img.shields.io/badge/Redux-764ABC?logo=redux&logoColor=white)
![Version](https://img.shields.io/badge/Versión-1.0.0-success)

## Descripción

TaskFlow permite a los usuarios crear una cuenta, iniciar sesión, personalizar su perfil y administrar sus tareas personales desde una interfaz sencilla e intuitiva.

La información de las tareas se almacena y sincroniza en tiempo real mediante Cloud Firestore, asociando cada tarea al usuario autenticado.

## Aplicación publicada

TaskFlow se encuentra disponible para dispositivos Android mediante Expo Application Services (EAS Build).

| Información | Detalle |
| --- | --- |
| Versión | 1.0.0 |
| Plataforma | Android |
| Formato | APK |
| Distribución | Preview |
| Compilación | EAS Build |

### [Descargar TaskFlow para Android](https://expo.dev/accounts/antoniocuadrado/projects/taskflow-app/builds/6acd6cda-aa37-4c99-b7ef-b1118d2f1659)

Para probar la aplicación:

1. Abrir el enlace desde un dispositivo Android.
2. Descargar el archivo APK.
3. Autorizar la instalación desde el navegador si Android lo solicita.
4. Instalar y abrir TaskFlow.
5. Crear una cuenta e iniciar sesión.

La aplicación puede ejecutarse sin Expo Go, sin una computadora y sin necesidad de configurar Firebase adicionalmente.

## Características principales

- Registro de usuarios con nombre, apellido, correo electrónico y contraseña.
- Inicio y cierre de sesión con Firebase Authentication.
- Persistencia de la sesión mediante AsyncStorage.
- Creación, consulta, actualización de estado y eliminación de tareas.
- Filtros de tareas: todas, pendientes y completadas.
- Sincronización en tiempo real con Cloud Firestore.
- Gestión del estado global mediante Redux Toolkit.
- Perfil personalizado con información del usuario.
- Selección de fotografía mediante Expo ImagePicker.
- Persistencia local de la fotografía de perfil.
- Visualización del avatar en Inicio y Perfil.
- Actualización automática del avatar mediante Redux.
- Navegación mediante Stack y Bottom Tabs.
- Acceso individual a las tareas de cada usuario.
- Validación de formularios.
- Manejo de errores y estados de carga.
- Interfaz con estilos y colores consistentes.

## Capturas de pantalla

Las siguientes imágenes corresponden a la aplicación ejecutada en un dispositivo Android.

### Autenticación

| Inicio de sesión | Registro de usuario |
| :---: | :---: |
| <img src="./screenshots/login.jpg" width="250" alt="Inicio de sesión"> | <img src="./screenshots/registro.jpg" width="250" alt="Registro de usuario"> |

### Gestión de tareas

| Listado de tareas | Nueva tarea |
| :---: | :---: |
| <img src="./screenshots/inicio.jpg" width="250" alt="Listado de tareas"> | <img src="./screenshots/nueva-tarea.jpg" width="250" alt="Nueva tarea"> |

| Detalle de tarea | Tareas pendientes |
| :---: | :---: |
| <img src="./screenshots/detalle.jpg" width="250" alt="Detalle de tarea"> | <img src="./screenshots/pendientes.jpg" width="250" alt="Tareas pendientes"> |

### Filtros y perfil

| Tareas completadas | Perfil de usuario |
| :---: | :---: |
| <img src="./screenshots/completadas.jpg" width="250" alt="Tareas completadas"> | <img src="./screenshots/perfil.jpg" width="250" alt="Perfil de usuario"> |

## Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| JavaScript | Lenguaje de programación |
| React Native | Desarrollo de la aplicación móvil |
| Expo | Entorno de desarrollo |
| Redux Toolkit | Gestión del estado global |
| React Redux | Conexión de componentes con Redux |
| React Navigation | Navegación entre pantallas |
| Firebase Authentication | Autenticación de usuarios |
| Cloud Firestore | Persistencia y sincronización de tareas |
| AsyncStorage | Persistencia local |
| Expo ImagePicker | Selección de fotografías |
| Expo FileSystem | Almacenamiento local del avatar |
| React Native Safe Area Context | Adaptación a las áreas seguras del dispositivo |
| EAS Build | Compilación y distribución de la aplicación |

## Pantallas

| Pantalla | Funcionalidad |
| --- | --- |
| Login | Inicio de sesión |
| Registro | Creación de usuarios |
| Inicio | Listado y filtrado de tareas |
| Nueva tarea | Formulario de creación |
| Detalle | Consulta, actualización de estado y eliminación |
| Perfil | Información personal, avatar y cierre de sesión |

## Estructura del proyecto

```text
taskflow-app/
├── assets/
├── screenshots/
│   ├── login.jpg
│   ├── registro.jpg
│   ├── inicio.jpg
│   ├── nueva-tarea.jpg
│   ├── detalle.jpg
│   ├── pendientes.jpg
│   ├── completadas.jpg
│   └── perfil.jpg
├── src/
│   ├── assets/
│   ├── constants/
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── redux/
│   │   ├── authSlice.js
│   │   ├── taskSlice.js
│   │   └── store.js
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── TaskListScreen.js
│   │   ├── TaskFormScreen.js
│   │   ├── TaskDetailScreen.js
│   │   └── ProfileScreen.js
│   ├── services/
│   │   ├── taskService.js
│   │   └── avatarService.js
│   └── theme/
├── App.js
├── index.js
├── firebaseConfig.js
├── app.json
├── eas.json
├── .gitignore
├── .easignore
├── package.json
├── package-lock.json
└── README.md
```

## Instalación y ejecución local

### Requisitos previos

- Node.js compatible con la versión de Expo del proyecto.
- npm.
- Git.
- Expo Go compatible o un emulador Android.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AntonioCuadradoV/taskflow-app.git
```

### 2. Ingresar al proyecto

```bash
cd taskflow-app
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
npx expo start
```

Escanear el código QR con Expo Go o utilizar un emulador compatible.

### Configuración de Firebase

El proyecto incluye la configuración del SDK cliente de Firebase en el archivo `firebaseConfig.js`.

Firebase Authentication y Cloud Firestore se encuentran previamente configurados, por lo que no es necesario crear un proyecto adicional ni modificar las credenciales para probar la aplicación.

## Arquitectura de la aplicación

El proyecto utiliza una estructura modular que separa las pantallas, los componentes reutilizables, la navegación, los servicios y la gestión del estado global.

### Gestión del estado global

La aplicación utiliza Redux Toolkit para administrar el estado global.

- `authSlice.js`: información del usuario, estado de autenticación y fotografía de perfil.
- `taskSlice.js`: listado de tareas y filtros.
- `store.js`: configuración centralizada de Redux.

Los componentes acceden al estado global mediante `useSelector` y ejecutan acciones mediante `useDispatch`.

### Navegación

La navegación se implementa mediante React Navigation.

- Stack público para las pantallas de inicio de sesión y registro.
- Bottom Tabs para las secciones Inicio y Perfil.
- Stack privado para el listado, creación y detalle de tareas.

La navegación cambia automáticamente según el estado de autenticación del usuario.

### Servicios

- `taskService.js`: operaciones de creación, consulta, actualización, eliminación y sincronización de tareas con Cloud Firestore.
- `avatarService.js`: almacenamiento y recuperación local de la fotografía de perfil.

## Base de datos

Las tareas se almacenan en la colección `tasks` de Cloud Firestore.

Cada tarea se representa mediante los siguientes campos:

| Campo | Tipo | Descripción |
| --- | --- | --- |
| id | String | Identificador del documento |
| title | String | Título de la tarea |
| description | String | Descripción de la tarea |
| category | String | Trabajo, Personal o Estudio |
| completed | Boolean | Estado de finalización |
| createdAt | String | Fecha de creación en formato ISO |
| userId | String | Identificador del propietario |

El identificador `id` corresponde al ID del documento generado por Firestore.

La aplicación utiliza una suscripción en tiempo real mediante `onSnapshot`, filtrando las tareas por el identificador del usuario autenticado.

Esto permite mantener actualizada la información entre las distintas pantallas y sesiones.

## Seguridad

Las reglas de seguridad de Firestore restringen las operaciones de lectura, creación, modificación y eliminación a los usuarios autenticados que sean propietarios de los documentos correspondientes.

### Reglas de Cloud Firestore

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {

      allow read: if request.auth != null
        && resource.data.userId == request.auth.uid;

      allow create: if request.auth != null
        && request.resource.data.userId == request.auth.uid;

      allow update: if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid;

      allow delete: if request.auth != null
        && resource.data.userId == request.auth.uid;
    }
  }
}
```

La configuración incluida en el repositorio corresponde al SDK cliente de Firebase y no contiene claves privadas ni credenciales administrativas.

## Fotografía de perfil

El usuario puede seleccionar una fotografía desde la galería de su dispositivo mediante Expo ImagePicker.

La imagen se almacena localmente mediante Expo FileSystem y AsyncStorage, asociada al identificador del usuario.

Redux permite mostrar y actualizar la fotografía simultáneamente en las pantallas Inicio y Perfil.

La fotografía permanece guardada al reiniciar la aplicación en el mismo dispositivo móvil.

Si el usuario cancela la selección de una imagen, se conserva la fotografía anterior.

En caso de no tener una fotografía configurada, se muestra la inicial del nombre del usuario.

### Alcance del almacenamiento

El avatar se almacena localmente en el dispositivo móvil. No se sincroniza entre dispositivos ni se almacena en Firebase Storage.

Las tareas, en cambio, se almacenan en Cloud Firestore y se encuentran asociadas a la cuenta del usuario.

## Validaciones y manejo de errores

La aplicación incorpora mecanismos para controlar situaciones comunes de uso:

- Validación de campos obligatorios.
- Validación de correo electrónico y contraseña.
- Confirmación de contraseña durante el registro.
- Validación de título y descripción de las tareas.
- Estados de carga durante la autenticación.
- Mensajes de error en operaciones con Firebase.
- Manejo de cancelación del selector de imágenes.
- Confirmación antes de eliminar una tarea.
- Visualización de estados vacíos en el listado de tareas.

## Compilación y despliegue

La aplicación fue compilada mediante EAS Build utilizando el perfil `preview`, configurado para generar un archivo APK instalable en dispositivos Android.

Comando utilizado:

```bash
eas build --platform android --profile preview
```

El archivo `eas.json` contiene los perfiles de compilación del proyecto.

La compilación finalizó correctamente y la aplicación fue instalada y probada en un dispositivo Android físico.

## Autor

**Antonio Cuadrado Valdez**

Proyecto final de Desarrollo de Aplicaciones Móviles — Coderhouse.

GitHub: [AntonioCuadradoV](https://github.com/AntonioCuadradoV)

---

**TaskFlow** — Organizá tus tareas, administrá tu tiempo y mantené todo bajo control.
