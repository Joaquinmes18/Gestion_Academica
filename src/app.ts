import { EstudianteService } from './services/estudiante.service.js';
import { CursoService } from './services/curso.service.js';
import { InscripcionService } from './services/inscripcion.service.js';
import { EstadoEstudiante, EstadoCurso } from './models/types.js';

// Instanciar Servicios
const estudianteService = new EstudianteService();
const cursoService = new CursoService();
const inscripcionService = new InscripcionService();

// Navegación por Pestañas
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // e.currentTarget asegura que siempre tomemos el botón, no el texto dentro de él
        const botonClickeado = e.currentTarget as HTMLButtonElement; 
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        const target = botonClickeado.dataset.target;
        botonClickeado.classList.add('active');
        document.getElementById(target!)?.classList.add('active');
        
        if(target === 'inscripciones') llenarSelectsInscripcion();
        if(target === 'dashboard') renderEstadisticas();
    });
});

/* ================== ESTUDIANTES ================== */
const formEstudiante = document.getElementById('form-estudiante') as HTMLFormElement;
const tablaEstudiantes = document.querySelector('#tabla-estudiantes tbody') as HTMLTableSectionElement;

function renderEstudiantes(filtro: string = "") {
    tablaEstudiantes.innerHTML = '';
    const lista = filtro ? estudianteService.search(filtro) : estudianteService.getAll();
    lista.forEach(est => {
        tablaEstudiantes.innerHTML += `
            <tr>
                <td>${est.id}</td><td>${est.nombre}</td><td>${est.correo}</td><td>${est.carrera}</td>
                <td style="color: ${est.estado === 'activo' ? 'green' : 'red'}">${est.estado}</td>
                <td><button class="btn-danger" onclick="eliminarEstudiante(${est.id})">Eliminar</button></td>
            </tr>`;
    });
    renderEstadisticas();
}

formEstudiante.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorMsg = document.getElementById('est-error') as HTMLParagraphElement;
    try {
        estudianteService.add({
            nombre: (document.getElementById('est-nombre') as HTMLInputElement).value,
            correo: (document.getElementById('est-correo') as HTMLInputElement).value,
            edad: parseInt((document.getElementById('est-edad') as HTMLInputElement).value),
            carrera: (document.getElementById('est-carrera') as HTMLInputElement).value,
            estado: (document.getElementById('est-estado') as HTMLSelectElement).value as EstadoEstudiante
        });
        formEstudiante.reset(); errorMsg.textContent = ''; renderEstudiantes();
    } catch (error: any) { errorMsg.textContent = error.message; }
});

(window as any).eliminarEstudiante = (id: number) => {
    if(confirm("¿Eliminar estudiante?")) { estudianteService.delete(id); renderEstudiantes(); }
};
document.getElementById('search-estudiante')?.addEventListener('input', (e) => renderEstudiantes((e.target as HTMLInputElement).value));

/* ================== CURSOS ================== */
const formCurso = document.getElementById('form-curso') as HTMLFormElement;
const tablaCursos = document.querySelector('#tabla-cursos tbody') as HTMLTableSectionElement;

function renderCursos(filtro: string = "") {
    tablaCursos.innerHTML = '';
    const lista = filtro ? cursoService.search(filtro) : cursoService.getAll();
    lista.forEach(cur => {
        tablaCursos.innerHTML += `
            <tr>
                <td>${cur.sigla}</td><td>${cur.nombre}</td><td>${cur.docente}</td><td>${cur.cupoMaximo}</td>
                <td style="color: ${cur.estado === 'disponible' ? 'green' : 'red'}">${cur.estado}</td>
                <td><button class="btn-danger" onclick="eliminarCurso(${cur.id})">Eliminar</button></td>
            </tr>`;
    });
    renderEstadisticas();
}

formCurso.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorMsg = document.getElementById('cur-error') as HTMLParagraphElement;
    try {
        cursoService.add({
            nombre: (document.getElementById('cur-nombre') as HTMLInputElement).value,
            sigla: (document.getElementById('cur-sigla') as HTMLInputElement).value,
            docente: (document.getElementById('cur-docente') as HTMLInputElement).value,
            cupoMaximo: parseInt((document.getElementById('cur-cupo') as HTMLInputElement).value),
            estado: (document.getElementById('cur-estado') as HTMLSelectElement).value as EstadoCurso
        });
        formCurso.reset(); errorMsg.textContent = ''; renderCursos();
    } catch (error: any) { errorMsg.textContent = error.message; }
});

(window as any).eliminarCurso = (id: number) => {
    if(confirm("¿Eliminar curso?")) { cursoService.delete(id); renderCursos(); }
};
document.getElementById('search-curso')?.addEventListener('input', (e) => renderCursos((e.target as HTMLInputElement).value));

/* ================== INSCRIPCIONES ================== */
const formInscripcion = document.getElementById('form-inscripcion') as HTMLFormElement;
const tablaInscripciones = document.querySelector('#tabla-inscripciones tbody') as HTMLTableSectionElement;

function llenarSelectsInscripcion() {
    const selEst = document.getElementById('ins-estudiante') as HTMLSelectElement;
    const selCur = document.getElementById('ins-curso') as HTMLSelectElement;
    selEst.innerHTML = '<option value="">Seleccione...</option>' + estudianteService.getAll().map(e => `<option value="${e.id}">${e.nombre}</option>`).join('');
    selCur.innerHTML = '<option value="">Seleccione...</option>' + cursoService.getAll().map(c => `<option value="${c.id}">${c.sigla} - ${c.nombre}</option>`).join('');
}

function renderInscripciones() {
    tablaInscripciones.innerHTML = '';
    inscripcionService.getAll().forEach(ins => {
        const est = estudianteService.getAll().find(e => e.id === ins.estudianteId)?.nombre || 'Desconocido';
        const cur = cursoService.getAll().find(c => c.id === ins.cursoId)?.nombre || 'Desconocido';
        tablaInscripciones.innerHTML += `
            <tr>
                <td>${ins.id}</td><td>${est}</td><td>${cur}</td><td>${ins.fecha}</td>
                <td style="color: ${ins.estado === 'activa' ? 'green' : 'red'}">${ins.estado}</td>
                <td>
                    ${ins.estado === 'activa' ? `<button class="btn-danger" onclick="cancelarInscripcion(${ins.id})">Cancelar</button>` : 'Cancelada'}
                </td>
            </tr>`;
    });
    renderEstadisticas();
}

formInscripcion.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorMsg = document.getElementById('ins-error') as HTMLParagraphElement;
    try {
        const eId = parseInt((document.getElementById('ins-estudiante') as HTMLSelectElement).value);
        const cId = parseInt((document.getElementById('ins-curso') as HTMLSelectElement).value);
        inscripcionService.add(eId, cId, estudianteService.getAll(), cursoService.getAll());
        formInscripcion.reset(); errorMsg.textContent = ''; renderInscripciones();
    } catch (error: any) { errorMsg.textContent = error.message; }
});

(window as any).cancelarInscripcion = (id: number) => {
    if(confirm("¿Cancelar inscripción?")) { inscripcionService.cancelar(id); renderInscripciones(); }
};

/* ================== ESTADÍSTICAS ================== */
function renderEstadisticas() {
    document.getElementById('stat-estudiantes')!.textContent = estudianteService.getAll().length.toString();
    document.getElementById('stat-cursos')!.textContent = cursoService.getAll().length.toString();
    document.getElementById('stat-inscripciones')!.textContent = inscripcionService.getAll().filter(i => i.estado === 'activa').length.toString();
}

// Inicializar aplicación
renderEstudiantes();
renderCursos();
renderInscripciones();
renderEstadisticas();