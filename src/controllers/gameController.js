const { readData, writeData, uuidv4 } = require('../models/gameModel');

const getAllGames = (req, res) => {
    const games = readData();
    res.json(games);
};

const getGameById = (req, res) => {
    const games = readData();
    const game = games.find(g => g.id === req.params.id);
    if (game) {
        res.json(game);
    } else {
        res.status(404).json({ message: 'Game not found' });
    }
};

const createGame = (req, res) => {
    const { title, genre, platform, releaseYear } = req.body;

    if (!title || !genre || !platform) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const games = readData();
    const newGame = {
        id: uuidv4(),
        title,
        genre,
        platform,
        releaseYear: releaseYear || null,
        createdAt: new Date().toISOString()
    };

    games.push(newGame);
    writeData(games);
    res.status(201).json(newGame);
};

const updateGame = (req, res) => {
    const { id } = req.params;
    const { title, genre, platform, releaseYear } = req.body;

    const games = readData();
    const index = games.findIndex(g => g.id === id);

    if (index !== -1) {
        games[index] = {
            ...games[index],
            title: title || games[index].title,
            genre: genre || games[index].genre,
            platform: platform || games[index].platform,
            releaseYear: releaseYear || games[index].releaseYear,
            updatedAt: new Date().toISOString()
        };
        writeData(games);
        res.json(games[index]);
    } else {
        res.status(404).json({ message: 'Game not found' });
    }
};

const deleteGame = (req, res) => {
    const { id } = req.params;
    const games = readData();
    const filteredGames = games.filter(g => g.id !== id);

    if (games.length !== filteredGames.length) {
        writeData(filteredGames);
        res.json({ message: 'Game deleted successfully' });
    } else {
        res.status(404).json({ message: 'Game not found' });
    }
};

module.exports = {
    getAllGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
};
