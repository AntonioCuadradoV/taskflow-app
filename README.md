# TaskFlow — Lista de tareas con detalle

Aplicación móvil desarrollada con **React Native y Expo** como parte del curso de Desarrollo de Aplicaciones de Coderhouse.

Este proyecto permite crear tareas, visualizarlas en una lista y acceder a sus detalles mediante una navegación simulada utilizando estados de React.

## Funcionalidades

- **Creación de tareas:** formulario para ingresar título, descripción y categoría.
- **Validación de formularios:** comprobación de los campos obligatorios y sus longitudes mínimas.
- **Listado de tareas:** visualización dinámica utilizando `FlatList`.
- **Estado vacío:** mensaje informativo cuando no existen tareas.
- **Detalle de tareas:** visualización del título, descripción, categoría y fecha de creación.
- **Navegación simulada:** cambio entre lista, formulario y detalle mediante `useState`.
- **Botones de retorno:** permiten regresar a la lista principal.
- **Tarjeta de perfil:** componente reutilizable que muestra información del usuario.

## Tecnologías utilizadas

- React Native
- Expo
- JavaScript
- React Hooks (`useState`)
- React Native `StyleSheet`
- React Native `FlatList`

## Estructura del proyecto

```text
TaskFlow/
├── assets/
├── src/
│   ├── components/
│   │   ├── EmptyState.js
│   │   └── ProfileCard.js
│   ├── constants/
│   │   └── colors.js
│   ├── screens/
│   │   ├── TaskListScreen.js
│   │   ├── TaskFormScreen.js
│   │   ├── TaskDetailScreen.js
│   │   └── ProfileScreen.js
│   └── theme/
├── App.js
├── app.json
├── index.js
└── package.json
```

## Funcionamiento

### 1. Pantalla principal

La aplicación muestra la tarjeta de perfil y la lista de tareas creadas.

Cuando no existen tareas, aparece el mensaje:

> ¡No tienes tareas pendientes! Empieza por crear una arriba.

### 2. Creación de tareas

El botón **+ Nueva** abre un formulario que permite ingresar:

- Título de la tarea.
- Descripción.
- Categoría: Trabajo, Personal o Estudio.

Al guardar, la tarea se incorpora al estado local y aparece en la lista principal.

### 3. Detalle de tareas

Al seleccionar una tarea, se abre una vista con su información completa.

El botón **Volver a mis tareas** permite regresar al listado.

## Gestión del estado

El estado principal se administra en `App.js` utilizando `useState`:

- `tasks`: almacena las tareas creadas.
- `selectedTask`: identifica la tarea seleccionada.
- `currentView`: controla la vista que se muestra.

La navegación se realiza mediante renderizado condicional, sin depender de React Navigation.

**Nota:** las tareas se mantienen durante la sesión de la aplicación. Esta versión no implementa almacenamiento permanente.

## Instalación y ejecución

**Requisitos:** Node.js, npm y Expo Go en un dispositivo móvil.

Clonar el repositorio:

```bash
git clone -b checkpoint-lista-detalle https://github.com/AntonioCuadradoV/taskflow-app.git
```

Ingresar al proyecto:

```bash
cd taskflow-app
```

Instalar las dependencias:

```bash
npm install
```

Iniciar Expo:

```bash
npx expo start
```

Escanear el código QR con Expo Go para ejecutar la aplicación.

## Objetivo del checkpoint

Implementar una lista de tareas con manejo de estados vacíos, selección de elementos, pantalla de detalle y navegación simulada mediante estados locales de React.

Esta entrega corresponde a una etapa previa a la incorporación de React Navigation, Redux y Firebase.

## Repositorio

[Ver código del checkpoint en GitHub](https://github.com/AntonioCuadradoV/taskflow-app/tree/checkpoint-lista-detalle)

## Autor

Antonio Cuadrado

Proyecto académico desarrollado para Coderhouse.
