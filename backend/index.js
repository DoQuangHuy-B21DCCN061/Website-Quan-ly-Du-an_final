const express = require('express');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const techStackRoutes = require('./routes/techStackRoutes');
const projectRoutes = require('./routes/projectRoutes');
const projectTypeRoutes = require('./routes/projectTypeRoutes');
const projectStatusRoutes = require('./routes/projectStatusRoutes');
const centerRoutes = require('./routes/centerRoutes');
const clientRoutes = require('./routes/clientRoutes');
const experienceRoutes = require('./routes/experienceRoutes');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/techstacks', techStackRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/project-types', projectTypeRoutes);
app.use('/api/project-statuses', projectStatusRoutes);
app.use('/api/centers', centerRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/experience', experienceRoutes);

app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../frontend/login.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
