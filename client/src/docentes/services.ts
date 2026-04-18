import type { Docente, PersistenceDocente } from "./model";

const API_URL = 'http://localhost:3001/api/docentes';

const createDocente = async (docente: Docente): Promise<void> => {
  const payload = {
    nombre: docente.name,
    correo: docente.email,
    telefono: docente.phone,
    titulo: docente.title,
    dedicacion: docente.dedication,
    area_academica: docente.academic_area,
    years_exp: docente.years_experience,
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Failed to create docente');
    }
  } catch (error) {
    console.error('Error creating docente:', error);
    throw error;
  }
}

const cargarDocentes = async (): Promise<PersistenceDocente[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch docentes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching docentes:', error);
    throw error;
  }
}

export { cargarDocentes, createDocente };