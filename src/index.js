require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const requestRoutes = require('./routes/requestRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/requests', requestRoutes);

app.get('/', (req, res) => res.json({ message: 'Approval System API running' }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
