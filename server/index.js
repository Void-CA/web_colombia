const express = require('express');
const cors = require('cors');
const db = require('./db');
const { validDocenteFields } = require('./utils');
const { DocenteService } = require('./services');

const app = express();
app.use(cors());
app.use(express.json());

// OBTENER TODOS LOS DOCENTES
app.get('/api/docentes', (req, res) => {
    const docenteService = new DocenteService(db);
    docenteService.getAllDocentes((err, results) => {
        if (err) {
            console.error('Error fetching docentes:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        res.json(results);
    });
});

// AGREGAR UN NUEVO DOCENTE
app.post('/api/docentes', (req, res) => {
    const { name, email, phone, title, dedication, academic_area, years_experience } = req.body;

    console.log('Received docente data:', req.body);
    if (!validDocenteFields(req, res)) {
        return;
    }

    const docenteService = new DocenteService(db);
    docenteService.addDocente({ name, email, phone, title, dedication, academic_area, years_experience }, (err, results) => {
        if (err) {
            console.error('Error adding docente:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        res.json({ id: results.insertId, name, email, phone, title, dedication, academic_area, years_experience });
    });
});

app.put('/api/docentes/:id', (req, res) => {
    const { id } = req.params;
    const { name, email, phone, title, dedication, academic_area, years_experience } = req.body;

    if (!validDocenteFields(req, res)) {
        return;
    }

    const docenteService = new DocenteService(db);
    docenteService.updateDocente(id, { name, email, phone, title, dedication, academic_area, years_experience }, (err, results) => {
        if (err) {
            console.error('Error updating docente:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        if (results.affectedRows === 0) {
            res.status(404).json({ error: 'Docente not found' });
            return;
        }
        res.json({ id, name, email, phone, title, dedication, academic_area, years_experience });
    });
});

app.delete('/api/docentes/:id', (req, res) => {
    const { id } = req.params;

    const docenteService = new DocenteService(db);
    docenteService.deleteDocente(id, (err, results) => {
        if (err) {
            console.error('Error deleting docente:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        if (results.affectedRows === 0) {
            res.status(404).json({ error: 'Docente not found' });
            return;
        }
        res.json({ message: 'Docente deleted successfully' });
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});