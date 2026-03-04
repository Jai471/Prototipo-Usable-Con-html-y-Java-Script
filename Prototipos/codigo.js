// =====================
// 🔥 USUARIOS QUEMADOS
// =====================
const usuarios = [
  {user:"admin", pass:"1234", rol:"admin", pacienteId:null},
  {user:"medico", pass:"1234", rol:"medico", pacienteId:null},
  {user:"paciente", pass:"1234", rol:"paciente", pacienteId:1},
  {user:"agendador", pass:"1234", rol:"agendador", pacienteId:null}
];

let usuarioActual = null;

// =====================
// 🔥 DATOS MÁS REALES
// =====================
const medicos = [
  {
    id:1,
    cedula:"1098765432",
    nombre:"Dr. Juan Pérez",
    email:"juan@hospital.com",
    telefono:"3001112233",
    nacimiento:"1980-05-10",
    especialidad:"Cardiología"
  },
  {
    id:2,
    cedula:"1088888888",
    nombre:"Dra. Ana López",
    email:"ana@hospital.com",
    telefono:"3004445566",
    nacimiento:"1985-09-20",
    especialidad:"Fisioterapia"
  }
];

const pacientes = [
  {
    id:1,
    cedula:"1000000001",
    nombre:"Carlos Rodríguez",
    email:"carlos@mail.com",
    telefono:"3155551234",
    nacimiento:"1995-03-15",
    acudiente:"María Rodríguez"
  },
  {
    id:2,
    cedula:"1000000002",
    nombre:"María Gómez",
    email:"maria@mail.com",
    telefono:"3167778899",
    nacimiento:"1998-07-22",
    acudiente:"Pedro Gómez"
  }
];

let citas = [];

// =====================
// LOGIN
// =====================
function login(){
  const u = usuario.value.trim();
  const p = password.value.trim();

  const encontrado = usuarios.find(x => x.user===u && x.pass===p);

  if(!encontrado){
    toast("Usuario o contraseña incorrectos","error");
    return;
  }

  usuarioActual = encontrado;

  loginView.style.display="none";
  dashboard.style.display="block";

  cargarMenu(encontrado.rol);
}

// =====================
// LOGOUT (ARREGLADO)
// =====================
function logout(){
  usuarioActual = null;
  usuario.value = "";
  password.value = "";
  menuOpciones.innerHTML = "";
  contenido.innerHTML = "";
  dashboard.style.display="none";
  loginView.style.display="block";
  toast("Sesión cerrada","ok");
}

// =====================
// MENU POR ROL
// =====================
function cargarMenu(rol){
  menuOpciones.innerHTML="";
  tituloRol.innerText="Panel " + rol;

  // 🔴 ADMIN (SIN AGENDAR)
  if(rol==="admin"){
    agregarMenu("Ver médicos", verMedicos);
    agregarMenu("Ver pacientes", verPacientes);
  }

  // 🩺 MEDICO
  if(rol==="medico"){
    agregarMenu("Agendar cita", vistaAgendar);
  }

  // 👤 PACIENTE (usa su propio ID)
  if(rol==="paciente"){
    agregarMenu("Ver médicos", verMedicos);
    agregarMenu("Agendar cita", vistaAgendarPaciente);
  }

  // 📅 AGENDADOR
  if(rol==="agendador"){
    agregarMenu("Ver médicos", verMedicos);
    agregarMenu("Ver pacientes", verPacientes);
    agregarMenu("Agendar cita", vistaAgendar);
  }
}

function agregarMenu(texto, accion){
  const btn=document.createElement("button");
  btn.innerText=texto;
  btn.onclick=accion;
  menuOpciones.appendChild(btn);
}

// =====================
// 👀 VER LISTAS
// =====================
function verMedicos(){
  contenido.innerHTML = medicos.map(m => `
    <div>
      <b>${m.nombre}</b><br>
      CC: ${m.cedula}<br>
      Email: ${m.email}<br>
      Tel: ${m.telefono}<br>
      Esp: ${m.especialidad}
      <hr>
    </div>
  `).join("");
}

function verPacientes(){
  contenido.innerHTML = pacientes.map(p => `
    <div>
      <b>${p.nombre}</b><br>
      CC: ${p.cedula}<br>
      Email: ${p.email}<br>
      Tel: ${p.telefono}<br>
      Acudiente: ${p.acudiente}
      <hr>
    </div>
  `).join("");
}

// =====================
// 📅 AGENDAR GENERAL
// =====================
function vistaAgendar(){
  contenido.innerHTML = `
    <h3>Agendar Cita</h3>

    <select id="selPaciente">
      <option value="">Seleccione paciente</option>
      ${pacientes.map(p=>`<option value="${p.id}">${p.nombre}</option>`).join("")}
    </select><br><br>

    <select id="selMedico">
      <option value="">Seleccione médico</option>
      ${medicos.map(m=>`<option value="${m.id}">${m.nombre}</option>`).join("")}
    </select><br><br>

    <input type="date" id="fecha"><br><br>

    <button onclick="agendar()">Guardar cita</button>
  `;
}

// =====================
// 👤 AGENDAR PACIENTE
// =====================
function vistaAgendarPaciente(){
  contenido.innerHTML = `
    <h3>Agendar Cita</h3>

    <p><b>Paciente:</b> ${pacientes.find(p=>p.id===usuarioActual.pacienteId)?.nombre}</p>

    <select id="selMedico">
      <option value="">Seleccione médico</option>
      ${medicos.map(m=>`<option value="${m.id}">${m.nombre}</option>`).join("")}
    </select><br><br>

    <input type="date" id="fecha"><br><br>

    <button onclick="agendarPaciente()">Guardar cita</button>
  `;
}

// =====================
// VALIDACIONES
// =====================
function agendar(){
  const p = selPaciente.value;
  const m = selMedico.value;
  const f = fecha.value;

  if(!p || !m || !f){
    toast("Todos los campos son obligatorios","error");
    return;
  }

  citas.push({pacienteId:p, medicoId:m, fecha:f});
  toast("Cita agendada correctamente","ok");
}

function agendarPaciente(){
  const m = selMedico.value;
  const f = fecha.value;

  if(!m || !f){
    toast("Todos los campos son obligatorios","error");
    return;
  }

  citas.push({
    pacienteId: usuarioActual.pacienteId,
    medicoId: m,
    fecha: f
  });

  toast("Cita agendada correctamente","ok");
}

// =====================
// TOAST (TU MISMO)
// =====================
function toast(msg,tipo){
  const t = document.getElementById("toast");
  t.className="toast "+tipo;
  t.innerText=msg;
  t.style.display="block";
  setTimeout(()=>t.style.display="none",3000);
}