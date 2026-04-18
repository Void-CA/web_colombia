import DocenteForm from './docentes/components/DocenteForm'
import DocenteTable from './docentes/components/DocenteTable';
import type { Docente, PersistenceDocente } from "./docentes/model";
import { cargarDocentes, createDocente } from "./docentes/services";

import './App.css'
import { useEffect, useState } from 'react';




function App() {
  const [docentes, setDocentes] = useState<PersistenceDocente[]>([]);

  useEffect(() => {
    const fetchDocentes = async () => {
      try {
        const docentes = await cargarDocentes();
        setDocentes(docentes);
      } catch (error) {
        console.error('Error al cargar docentes:', error);
      }
    };

    fetchDocentes();
  }, []);
  
  const handleSubmit = async (data: Docente) => {
    try {
      await createDocente(data);
      console.log('Docente creado:', data);
    } catch (error) {
      console.error('Error al crear docente:', error);
    }
  }


  return (
    <>
    <DocenteForm action={handleSubmit}></DocenteForm>
    <DocenteTable docentes={docentes}></DocenteTable>
    </>
    
  )
}

export default App
