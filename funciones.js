// Funciones comunes del sitio Lo quieres, te lo vendo

// Validación del formulario de contacto
function validarFormularioContacto() {
  const form = document.getElementById("form-contacto");
  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let esValido = true;

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const mensaje = document.getElementById("mensaje");

    const errorNombre = document.getElementById("error-nombre");
    const errorCorreo = document.getElementById("error-correo");
    const errorMensaje = document.getElementById("error-mensaje");
    const exito = document.getElementById("form-exito");

    // limpiar errores anteriores
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";
    exito.textContent = "";

    if (nombre.value.trim() === "") {
      errorNombre.textContent = "Este campo está vacío, debe ingresar su nombre";
      esValido = false;
    }

    if (correo.value.trim() === "") {
      errorCorreo.textContent = "Este campo está vacío, es obligatorio";
      esValido = false;
    } else {
      const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!correoRegex.test(correo.value.trim())) {
        errorCorreo.textContent = "El correo no es válido";
        esValido = false;
      }
    }

    if (mensaje.value.trim() === "") {
      errorMensaje.textContent = "Este campo está vacío, debe escribir un mensaje";
      esValido = false;
    }

    if (esValido) {
      exito.style.color = "green";
      exito.textContent = "¡Pedido enviado correctamente!";
      form.reset();
    }
  });
}

document.addEventListener("DOMContentLoaded", validarFormularioContacto);
