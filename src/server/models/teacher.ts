import { Schema, model } from 'mongoose';

const teacherSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    subject: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    ratings: [{
        type: Schema.Types.ObjectId,
        ref: 'Rating',
    }],
}, { timestamps: true });

const Teacher = model('Teacher', teacherSchema);

export default Teacher;