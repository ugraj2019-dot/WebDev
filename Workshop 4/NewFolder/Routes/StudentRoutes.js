import { Router } from "express";
import {
  getStudentByID,
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../Controller/StudentController.js";

const router = Router();

router.get("/", getStudents);
router.get("/:id", getStudentByID);
router.post("/", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;
