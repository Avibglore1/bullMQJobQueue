import { Queue } from "bullmq";
import { connection } from "./connection.js";

export const ownershipQueue = new Queue("ownership-transfer", {
    connection,
    defaultJobOptions: {
        attempts: 5,
        backoff: {
            type: 'exponential',
            delay: 1000,
        },
        removeOnComplete: true,
        removeOnFail: false
    }
});