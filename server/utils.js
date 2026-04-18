function validDocenteFields(req, res) {
    const { name, email, phone, title, dedication, academic_area, years_experience } = req.body;

    if (!name || !email || !phone || !title || !dedication || !academic_area) {
        res.status(400).json({ error: 'All fields are required' });
        return false;
    }

    const yearsExpInt = parseInt(years_experience, 10);
    if (isNaN(yearsExpInt) || yearsExpInt < 0) {
        res.status(400).json({ error: 'Years of experience must be a non-negative integer' });
        return false;
    }

    return true;
}

module.exports = { validDocenteFields };