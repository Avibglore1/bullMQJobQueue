import { Worker } from "bullmq";
import {connection} from "../queue/connection.js";
import ownershipProcessor from "../processors/ownership.processor.js";
import {dlqQueue} from "./dlq.worker.js"
export const ownershipWorker = new Worker(
    'ownership-transfer',ownershipProcessor,
    {
        connection,
        concurrency: 5,
        limiter: {
            max: 10,
            duration: 1000
        }
    }
);

ownershipWorker.on('failed', async(job,err)=>{
    try {
        if(job.attemptsMade === job.opts.attempts){
            await dlqQueue.add('failed-transfer',{
                jobId: job.id,
                data: job.data,
                reason: err.message
            })
        }
    } catch (error) {
        console.error('Error pushing to DLQ:', e)
    }
});