# Lo quieres, te lo vendo

Sitio web del emprendimiento "Lo quieres, te lo vendo".
Actividad 1.3.3 - Explorando JavaScript (DSY1104 Desarrollo Full Stack II).

## Paginas

- `index.html` - pagina de inicio con el extracto de la empresa y la imagen.
- `contacto.html` - formulario de contacto para tomar pedidos.
- `estadisticas.html` - tabla de ventas con el plugin DataTable.

## Archivos

- `assets/style.css` - estilos externos del sitio.
- `funciones.js` - validacion del formulario de contacto. Se llama desde las
  tres paginas, aunque solo se usa en contacto.html.
- Bootstrap 5.3.3, jQuery y DataTables se cargan desde CDN.

## Punto 1 - Validacion del formulario

`funciones.js` tiene la funcion `validarFormularioContacto()`, que se engancha
al evento submit del formulario. Si un campo esta vacio muestra el mensaje
debajo de ese campo indicando cual falta, y no deja enviar. Si esta todo bien
muestra el mensaje de exito y limpia el formulario.

## Punto 2 - Tabla con DataTable

`estadisticas.html` tiene una tabla de 5 columnas (Producto, Categoria, Precio,
Stock, Pedidos del mes) con 10 filas. El plugin DataTable se aplica sobre esa
tabla y agrega el buscador, el orden por columna y la paginacion.

## Punto 3 - Pasos de Git que se hicieron

1. `git init` - se creo el repositorio local dentro de la carpeta del proyecto.
2. `git add .` - se copiaron los archivos del proyecto al repositorio.
3. `git commit` - primer commit con la estructura base del sitio.
4. Nuevos commits para cada cambio (esta documentacion y el footer), que son
   las nuevas versiones del repositorio local.
5. `git remote add origin` + `git push` - se subio el repositorio a GitHub.

La guia pide ademas que los demas integrantes clonen el repositorio, cada uno
suba un cambio y despues alguien junte todo. Esta entrega se hizo de forma
individual, asi que esa parte quedo cubierta con los commits propios en vez de
con los de varios integrantes.
