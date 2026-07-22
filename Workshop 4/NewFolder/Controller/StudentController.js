import { students } from '../StudentData/data.js';

export function getStudents(req, res) {
    res.json(students);
}

export function getStudentByID(req, res) {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
}

export function createStudent(req, res) {

    const student={
        id:students.length + 1,
        name: req.body.name,
        course: req.body.course,
    }
    students.push(student);
    res.status(201).json(student);
}

export function updateStudent(req, res) {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json(student);
}

export function deleteStudent(req, res) {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Not found" });
  }

  students.splice(index, 1);
  res.json({ message: "Student deleted" });
}