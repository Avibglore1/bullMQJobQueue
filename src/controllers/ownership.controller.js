import { enqueueOwnershipTransfer } from "../services/ownership.service.js";

export async function transferOwnershipController(req,res){
    try {
        const {unitId, from, to} = req.body;
        await enqueueOwnershipTransfer({unitId, from, to});
        return res.status(202).json({
            message: 'Ownership transfer queued successfully'
        })
    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}