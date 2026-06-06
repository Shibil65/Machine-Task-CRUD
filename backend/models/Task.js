const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: [ "pending", "in progress", "completed"],
        default: "pending"
    },
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);