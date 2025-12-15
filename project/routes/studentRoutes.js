const express = require("express");
const route = express.Router();
const studentController = require("../controllers/studentController");

route.get("/", studentController.showAllStudent);
route.get("/:id", studentController.showStudentById);
route.get("/add/new", studentController.showForm);
route.post("/add/new", studentController.addStudent);

module.exports = route;
