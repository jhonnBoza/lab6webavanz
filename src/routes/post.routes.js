import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/", postController.getAll);
router.post("/", postController.createFromView);
router.get("/:postId/edit", postController.editView);
router.post("/:postId/edit", postController.updateFromView);
router.post("/:postId/delete", postController.deleteFromView);

export default router;
