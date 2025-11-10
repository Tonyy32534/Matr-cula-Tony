
let numeroMatricula = 1;


const form = document.getElementById('matriculaForm');
const tablaBody = document.querySelector('#tablaEstudiantes tbody');
const errorMsg = document.getElementById('errorMsg');
const limpiarBtn = document.getElementById('limpiarBtn');

// Limpiar formulario
limpiarBtn.addEventListener('click', () => {
  form.reset();
  errorMsg.textContent = '';
});

// Enviar formulario
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Evita recarga

  // Limpiar error previo
  errorMsg.textContent = '';

  // Obtener valores
  const nombre = document.getElementById('nombre').value.trim();
  const cedula = document.getElementById('cedula').value.trim();
  const fechaNac = document.getElementById('fechaNac').value;
  const grado = document.getElementById('grado').value;
  const encargado = document.getElementById('encargado').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const seccion = document.querySelector('input[name="seccion"]:checked');

  // Validaciones
  if (!nombre || !cedula || !encargado || !telefono || !grado || !seccion) {
    errorMsg.textContent = 'Por favor, completa todos los campos obligatorios (*).';
    return;
  }

  // Agregar a la tabla
  const fila = document.createElement('tr');

  fila.innerHTML = `
    <td>${numeroMatricula}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fechaNac || '-'}</td>
    <td>${grado}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || '-'}</td>
    <td>${seccion.value}</td>
  `;

  tablaBody.appendChild(fila);

  // Incrementar matrícula
  numeroMatricula++;

  // Limpiar formulario
  form.reset();
  errorMsg.textContent = '';
});