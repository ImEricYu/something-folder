const students = require("../models/studentModel");
const fs = require("fs");

module.exports.showAllStudent = (req, res) => {
  res.render("studentList", { students });
};

module.exports.showStudentById = (req, res) => {
  const student = students.find(e => e.id == req.params.id);
  if (!student) return res.render("404");
  res.render("studentShow", student);
};

module.exports.showForm = (req, res) => res.render("addStudent");

module.exports.addStudent = (req, res) => {
  const student = req.body;
  student.id = students.length + 1;
  students.push(student);
  fs.appendFile("log.txt", `Adding student - ${student.name}: ${student.course}\n`, () => {});
  res.redirect("/students");
};
