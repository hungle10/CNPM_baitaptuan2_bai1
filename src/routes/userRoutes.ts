import express from "express";
import {
  createUser,
  getAllUsers,
  editUserForm,
  updateUser,
  deleteUser,
  showAddUserForm,
  showHomePage,
} from "../controllers/userController";

const router = express.Router();
router.get("/users", getAllUsers);
router.get("/users/edit/:id", editUserForm);
router.post("/users/edit/:id", updateUser);
router.get("/users/delete/:id", deleteUser);
router.get("/", showHomePage);

router.get("/add", showAddUserForm);
router.post("/add", createUser);


export default router;
