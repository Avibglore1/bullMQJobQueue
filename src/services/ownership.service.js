import { ownershipQueue } from "../queue/ownership.queue.js";

export async function enqueueOwnershipTransfer(data){
    const jobId = `transfer-${data.unitId}`;
    await ownershipQueue.add('transfer', data,{jobId});
}

