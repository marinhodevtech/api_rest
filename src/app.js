const express = require('express');
const cors = require('cors');
const gameRoutes = require('./routes/gameRoutes');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/games', gameRoutes);

app.get('/', (req, res) => {
    res.send('Game Collection API is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
