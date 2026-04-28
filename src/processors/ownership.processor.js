export default async function ownershipProcessor(job){
    const {unitId, from, to} = job.data;
    console.log(`Processing transfer for ${unitId}`);
    if(Math.random() < 0.3){
        throw new Error('Random failure');
    }
    return{
        success: true,
        unitId
    }
}