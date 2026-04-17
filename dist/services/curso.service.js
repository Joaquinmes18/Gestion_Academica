import { StorageHelper } from '../utils/storage.js';
export class CursoService {
    cursos = [];
    STORAGE_KEY = 'cursos';
    constructor() {
        this.cursos = StorageHelper.load(this.STORAGE_KEY);
    }
    getAll() {
        return this.cursos;
    }
    add(curso) {
        // Validación: sigla única
        if (this.cursos.some(c => c.sigla.toLowerCase() === curso.sigla.toLowerCase())) {
            throw new Error("La sigla del curso ya existe.");
        }
        const nuevoCurso = { ...curso, id: Date.now() };
        this.cursos.push(nuevoCurso);
        this.save();
    }
    delete(id) {
        this.cursos = this.cursos.filter(c => c.id !== id);
        this.save();
    }
    search(query) {
        return this.cursos.filter(c => c.nombre.toLowerCase().includes(query.toLowerCase()) ||
            c.sigla.toLowerCase().includes(query.toLowerCase()));
    }
    save() {
        StorageHelper.save(this.STORAGE_KEY, this.cursos);
    }
}
