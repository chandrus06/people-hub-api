import mongoose from 'mongoose';

const timeTrackingSchema = new mongoose.Schema(
    {
        empId: {
            type: String,
            required: true
        },
        punchInTime: {
            type: Date,
            required: false,
            default: Date.now
        },
        punchOutTime: {
            type: Date,
            required: false,
            default: null
        },
        totalHours: {
            type: String,
            required: true,
            default: 0
        },
        status:{
            type: String,
            required: true
        },
        date: {
            type: Date,
            required: true,
            default: () => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return today;
            }
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model('TimeTracking', timeTrackingSchema);
