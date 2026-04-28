import mongoose from "mongoose";

const failedJobSchema = new mongoose.Schema({
    jobId: String,
    data: Object,
    reason: String,
    createdAt: {type: Date, default: Date.now}
});

export default mongoose.model('FailedJob', failedJobSchema);
