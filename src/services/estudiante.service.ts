import { Estudiante } from '../models/types.js'; // Obligatorio poner .js al final en ES6 Modules de navegador
import { StorageHelper } from '../utils/storage.js';

export class EstudianteService {
    private estudiantes: Estudiante[] = [];
    private readonly STORAGE_KEY = 'estudiantes';

    constructor() {
        this.estudiantes = StorageHelper.load<Estudiante>(this.STORAGE_KEY);
    }

    getAll(): Estudiante[] {
        return this.estudiantes;
    }

    add(estudiante: Omit<Estudiante, 'id'>): void {
        // Validación: email único
        if (this.estudiantes.some(e => e.correo === estudiante.correo)) {
            throw new Error("El correo ya está registrado.");
        }
        
        const nuevoEstudiante: Estudiante = {
            ...estudiante,
            id: Date.now() // Generador de ID simple
        };
        
        this.estudiantes.push(nuevoEstudiante);
        this.save();
    }

    update(id: number, datosModificados: Omit<Estudiante, 'id'>): void {
        const index = this.estudiantes.findIndex(e => e.id === id);
        if (index !== -1) {
            this.estudiantes[index] = { ...datosModificados, id };
            this.save();
        }
    }

    delete(id: number): void {
        this.estudiantes = this.estudiantes.filter(e => e.id !== id);
        this.save();
    }

    search(query: string): Estudiante[] {
        return this.estudiantes.filter(e => e.nombre.toLowerCase().includes(query.toLowerCase()));
    }

    private save(): void {
        StorageHelper.save(this.STORAGE_KEY, this.estudiantes);
    }
}