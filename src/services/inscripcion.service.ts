import { Inscripcion, Estudiante, Curso } from '../models/types.js';
import { StorageHelper } from '../utils/storage.js';

export class InscripcionService {
    private inscripciones: Inscripcion[] = [];
    private readonly STORAGE_KEY = 'inscripciones';

    constructor() {
        this.inscripciones = StorageHelper.load<Inscripcion>(this.STORAGE_KEY);
    }

    getAll(): Inscripcion[] {
        return this.inscripciones;
    }

    add(estudianteId: number, cursoId: number, estudiantes: Estudiante[], cursos: Curso[]): void {
        const estudiante = estudiantes.find(e => e.id === estudianteId);
        const curso = cursos.find(c => c.id === cursoId);

        if (!estudiante) throw new Error("Estudiante no encontrado.");
        if (!curso) throw new Error("Curso no encontrado.");
        
        // Validaciones estrictas
        if (estudiante.estado === 'inactivo') throw new Error("El estudiante está inactivo.");
        if (curso.estado === 'cerrado') throw new Error("El curso está cerrado.");
        
        const inscritosEnCurso = this.inscripciones.filter(i => i.cursoId === cursoId && i.estado === 'activa');
        if (inscritosEnCurso.length >= curso.cupoMaximo) throw new Error("El curso ha alcanzado su cupo máximo.");

        const yaInscrito = this.inscripciones.some(i => i.estudianteId === estudianteId && i.cursoId === cursoId && i.estado === 'activa');
        if (yaInscrito) throw new Error("El estudiante ya está inscrito en este curso.");

        const nuevaInscripcion: Inscripcion = {
            id: Date.now(),
            estudianteId,
            cursoId,
            fecha: new Date().toISOString().split('T')[0], // Fecha actual YYYY-MM-DD
            estado: 'activa'
        };
        
        this.inscripciones.push(nuevaInscripcion);
        this.save();
    }

    cancelar(id: number): void {
        const index = this.inscripciones.findIndex(i => i.id === id);
        if (index !== -1) {
            this.inscripciones[index].estado = 'cancelada';
            this.save();
        }
    }

    private save(): void {
        StorageHelper.save(this.STORAGE_KEY, this.inscripciones);
    }
}