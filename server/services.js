function DocenteService(db) {
    this.getAllDocentes = (callback) => {
        const query = 'SELECT * FROM docentes';
        db.query(query, callback);
    };

    this.addDocente = (docenteData, callback) => {
        const { name, email, phone, title, dedication, academic_area, years_experience } = docenteData;
        const query = 'INSERT INTO docentes (nombre, correo, telefono, titulo, dedicacion, area_academica, years_exp) VALUES (?, ?, ?, ?, ?, ?, ?)';
        db.query(query, [name, email, phone, title, dedication, academic_area, years_experience], callback);
    };

    this.updateDocente = (id, docenteData, callback) => {
        const { name, email, phone, title, dedication, academic_area, years_experience } = docenteData;
        const query = 'UPDATE docentes SET nombre = ?, correo = ?, telefono = ?, titulo = ?, dedicacion = ?, area_academica = ?, years_exp = ? WHERE id = ?';
        db.query(query, [name, email, phone, title, dedication, academic_area, years_experience, id], callback);
    };

    this.deleteDocente = (id, callback) => {
        const query = 'DELETE FROM docentes WHERE id = ?';
        db.query(query, [id], callback);
    };
}

module.exports = { DocenteService };