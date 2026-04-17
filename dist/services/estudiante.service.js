import { StorageHelper } from '../utils/storage.js';
export class EstudianteService {
    estudiantes = [];
    STORAGE_KEY = 'estudiantes';
    constructor() {
        this.estudiantes = StorageHelper.load(this.STORAGE_KEY);
    }
    getAll() {
        return this.estudiantes;
    }
    add(estudiante) {
        // Validación: email único
        if (this.estudiantes.some(e => e.correo === estudiante.correo)) {
            throw new Error("El correo ya está registrado.");
        }
        const nuevoEstudiante = {
            ...estudiante,
            id: Date.now() // Generador de ID simple
        };
        this.estudiantes.push(nuevoEstudiante);
        this.save();
    }
    update(id, datosModificados) {
        const index = this.estudiantes.findIndex(e => e.id === id);
        if (index !== -1) {
            this.estudiantes[index] = { ...datosModificados, id };
            this.save();
        }
    }
    delete(id) {
        this.estudiantes = this.estudiantes.filter(e => e.id !== id);
        this.save();
    }
    search(query) {
        return this.estudiantes.filter(e => e.nombre.toLowerCase().includes(query.toLowerCase()));
    }
    save() {
        StorageHelper.save(this.STORAGE_KEY, this.estudiantes);
    }
}
