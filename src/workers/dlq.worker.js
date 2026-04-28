import { Queue,Worker } from "bullmq";
import { connection } from "../queue/connection.js";
import FailedJob from "../models/failedjob.model.js";
import {io} from "../sockets/socket.js";

export const dlqWorker = new Worker(
    'ownership-dlq',
    async(job) =>{
        await FailedJob.create({
            jobId: job.id,
            data: job.data,
            reason: job.failedReason
        });
        io.emit('job_failed',{
            jobId: job.id,
            reason: job.failedReason,
        });
    },{connection}
)
