import express from "express";

import {
  saveRatingController,
  getGameRatingController,
  getUsersRatingController,
} from "../controllers/ratingController";

import { authMiddleware } from "../middleware/authMiddleware";

const ratingRoute = express.Router();

ratingRoute.get("/:gameId", getGameRatingController);

ratingRoute.get("/:gameId/me", authMiddleware, getUsersRatingController);

ratingRoute.post("/:gameId", authMiddleware, saveRatingController);

export default ratingRoute;
