const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    titulo: { 
        type: String, 
        required: true 
    },
    descripcion: String,
    tecnologia: {
        type: String,
        enum: ['Java', 'JS', 'Python', 'Node', 'Otro'], // Enum simple
        default: 'JS'
    },
    estado: {
        type: String,
        enum: ['pending', 'done'],
        default: 'pending'
    },
    fecha: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Task', TaskSchema);