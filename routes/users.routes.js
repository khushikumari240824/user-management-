import express from "express";
import {
  getUser,
  createUser,
  updateUser,
  patchUser,
  deleteUser,
  validateUserId
} from "../controller/user.Controller.js";

const router = express.Router();

router.get("/", getUser);
router.post("/", createUser);
router.put("/:id",validateUserId, updateUser);
router.patch("/:id",validateUserId, patchUser);   
router.delete("/:id",validateUserId, deleteUser);

export default router;
