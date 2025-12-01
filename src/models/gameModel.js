const mongoose = require('mongoose');

const gameSchema = mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'O título é obrigatório']
    },
    genero: {
        type: String,
        required: [true, 'O gênero é obrigatório']
    },
    plataforma: {
        type: String,
        required: [true, 'A plataforma é obrigatória']
    },
    lancamento: {
        type: Number,
        required: [true, 'O ano de lançamento é obrigatório']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Game', gameSchema);
