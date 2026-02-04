import express from "express";
import {
  getUser,
  createUser,
  updateUser,
  patchUser,
  deleteUser
} from "../controller/user.Controller.js";

const router = express.Router();

router.get("/", getUser);
router.post("/", createUser);
router.put("/:id", updateUser);
router.patch("/:id", patchUser);   
router.delete("/:id", deleteUser);

export default router;
