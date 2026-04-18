import type {  PersistenceDocente } from "../model";
interface DocenteTableProps {
    docentes: PersistenceDocente[];
}

function DocenteTable({ docentes }: DocenteTableProps) {
    return (
        <div className="docente-table-wrapper">
        <table className="docente-table">
            <thead className="docente-table__head">
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Title</th>
                    <th>Dedication</th>
                    <th>Academic Area</th>
                    <th>Years of Experience</th>
                    <th>Created At</th>
                </tr>
            </thead>
            <tbody>
                {docentes.map((docente) => (
                    <tr key={docente.id}>
                        <td>{docente.nombre}</td>
                        <td>{docente.correo}</td>
                        <td>{docente.telefono}</td>
                        <td>{docente.titulo}</td>
                        <td>{docente.dedicacion}</td>
                        <td>{docente.area_academica}</td>
                        <td>{docente.years_exp}</td>
                        <td>{docente.created_at}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    )
}

export default DocenteTable;