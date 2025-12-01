const Game = require('../models/gameModel');
const asyncHandler = require('express-async-handler');

// @desc    Get all games
// @route   GET /games
// @access  Public
const getAllGames = asyncHandler(async (req, res) => {
    const games = await Game.find();
    res.json(games);
});

// @desc    Get game by ID
// @route   GET /games/:id
// @access  Public
const getGameById = asyncHandler(async (req, res) => {
    const game = await Game.findById(req.params.id);

    if (game) {
        res.json(game);
    } else {
        res.status(404);
        throw new Error('Game não encontrado');
    }
});

// @desc    Create new game
// @route   POST /games
// @access  Private
const createGame = asyncHandler(async (req, res) => {
    const { titulo, genero, plataforma, lancamento } = req.body;

    if (!titulo || !genero || !plataforma || !lancamento) {
        res.status(400);
        throw new Error('Por favor, preencha todos os campos obrigatórios');
    }

    const game = await Game.create({
        titulo,
        genero,
        plataforma,
        lancamento
    });

    res.status(201).json(game);
});

// @desc    Update game
// @route   PUT /games/:id
// @access  Private
const updateGame = asyncHandler(async (req, res) => {
    const game = await Game.findById(req.params.id);

    if (game) {
        game.titulo = req.body.titulo || game.titulo;
        game.genero = req.body.genero || game.genero;
        game.plataforma = req.body.plataforma || game.plataforma;
        game.lancamento = req.body.lancamento || game.lancamento;

        const updatedGame = await game.save();
        res.json(updatedGame);
    } else {
        res.status(404);
        throw new Error('Game não encontrado');
    }
});

// @desc    Delete game
// @route   DELETE /games/:id
// @access  Private
const deleteGame = asyncHandler(async (req, res) => {
    const game = await Game.findById(req.params.id);

    if (game) {
        await game.deleteOne();
        res.json({ message: 'Game removido com sucesso' });
    } else {
        res.status(404);
        throw new Error('Game não encontrado');
    }
});

module.exports = {
    getAllGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
};
