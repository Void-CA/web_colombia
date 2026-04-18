export interface Docente {
  name: string;
  email: string;
  phone: string;
  title: string;
  dedication: string;
  academic_area: string;
  years_experience: number;
}

export interface PersistenceDocente {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  titulo: string;
  dedicacion: string;
  area_academica: string;
  years_exp: number;
  created_at: string;
}