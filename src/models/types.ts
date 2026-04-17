export type EstadoEstudiante = "activo" | "inactivo";
export type EstadoCurso = "disponible" | "cerrado";
export type EstadoInscripcion = "activa" | "cancelada";

export interface Estudiante {
    id: number;
    nombre: string;
    correo: string;
    edad: number;
    carrera: string;
    estado: EstadoEstudiante;
}

export interface Curso {
    id: number;
    nombre: string;
    sigla: string;
    docente: string;
    cupoMaximo: number;
    estado: EstadoCurso;
}

export interface Inscripcion {
    id: number;
    estudianteId: number;
    cursoId: number;
    fecha: string;
    estado: EstadoInscripcion;
}