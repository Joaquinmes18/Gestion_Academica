import { Curso } from '../models/types.js';
import { StorageHelper } from '../utils/storage.js';

export class CursoService {
    private cursos: Curso[] = [];
    private readonly STORAGE_KEY = 'cursos';

    constructor() {
        this.cursos = StorageHelper.load<Curso>(this.STORAGE_KEY);
    }

    getAll(): Curso[] {
        return this.cursos;
    }

    add(curso: Omit<Curso, 'id'>): void {
        // Validación: sigla única
        if (this.cursos.some(c => c.sigla.toLowerCase() === curso.sigla.toLowerCase())) {
            throw new Error("La sigla del curso ya existe.");
        }
        
        const nuevoCurso: Curso = { ...curso, id: Date.now() };
        this.cursos.push(nuevoCurso);
        this.save();
    }

    delete(id: number): void {
        this.cursos = this.cursos.filter(c => c.id !== id);
        this.save();
    }

    search(query: string): Curso[] {
        return this.cursos.filter(c => 
            c.nombre.toLowerCase().includes(query.toLowerCase()) || 
            c.sigla.toLowerCase().includes(query.toLowerCase())
        );
    }

    private save(): void {
        StorageHelper.save(this.STORAGE_KEY, this.cursos);
    }
}