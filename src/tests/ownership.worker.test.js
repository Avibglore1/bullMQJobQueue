import {Worker} from "bullmq";
import ownershipProcessor from "../processors/ownership.processor.js";
import { ownershipQueue } from "../queue/ownership.queue.js";

test('should process job successfully', async()=>{
    const job = {
        data: {unitId: '123', from: 'A', to: 'B'},
    };

    const result = await ownershipProcessor(job);
    expect(result.success).toBe(true);
});

test('duplicate job should not re-run', async()=>{
    const jobId = 'transfer-123';

    await ownershipQueue.add('transfer', {unitId:'123'}, {jobId});
    await ownershipQueue.add('transfer', {unitId:'123'}, {jobId});

    const jobs = await ownershipQueue.getJobs(['waiting']);

    expect(jobs.length).toBe(1);
})