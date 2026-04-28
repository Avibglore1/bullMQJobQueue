import express from "express";
import { transferOwnershipController } from "../controllers/ownership.controller.js";

const router = express.Router();

router.post("/transfer", transferOwnershipController);

export default router