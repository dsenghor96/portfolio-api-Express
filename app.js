const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/connectdb');
const projectRoutes = require('./routes/projectRoutes');

dotenv.config()
const app = express()
connectDB();

app.use(express.json())
app.use('/uploads', express.static('uploads'));
app.get('/', (req, res) => {
  res.json({ message: 'API Portfolio opérationnelle ✅' });
});
// Routes des projets
app.use('/api/projects', projectRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});