const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const authMiddleware = require('../middlewares/authMiddleware');

// Apply auth middleware to all routes or specific ones?
// Requirement says "secure", so let's apply to write operations or all?
// Usually read is public, write is protected. But let's protect all for "secure system".
// Or maybe just write operations. Let's protect all for now as per "secure system".
// Actually, let's make GET public and POST/PUT/DELETE protected for better UX demonstration?
// "O sistema deverá permitir que usuários cadastrem, consultem... de forma organizada e segura."
// Let's protect everything to be safe.

router.get('/', gameController.getAllGames);
router.get('/:id', gameController.getGameById);
router.post('/', authMiddleware, gameController.createGame);
router.put('/:id', authMiddleware, gameController.updateGame);
router.delete('/:id', authMiddleware, gameController.deleteGame);

module.exports = router;
