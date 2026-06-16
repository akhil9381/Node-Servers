const express = require("express");
const fs = require("fs");
function getStudents() {
  const students = fs.readFileSync("./students.json", "utf-8");
  return JSON.parse(students);
}
function saveStudents(students) {
  fs.writeFileSync("./students.json", JSON.stringify(students));
}
const app = express();
app.listen(2000, () => {
  console.log("Server is running....");
});
app.use(express.json());
app.post("/students", (req, res) => {
  let student = req.body;
  let students = getStudents();
  student.id = students.length > 0 ? students[students.length - 1].id + 1 : 1;
  students.push(student);
  saveStudents(students);
  res.status(200).json({ message: "Student Added Successfully" });
});
app.get("/students", (req, res) => {
  res.status(200).json(getStudents());
});
app.get("/students/:id", (req, res) => {
  let id = req.params.id;
  let students = getStudents();
  let student = students.find((x) => x.id == id);
  if (!student) {
    return res.status(404).json({ "message": "Student not found" });
  }
  res.status(200).json(student);
});
app.put("/students/:id", (req, res) => {
  let id = req.params.id;
  let students = getStudents();
  let idx = students.findIndex((x) => x.id == id);
  if (idx==-1) {
    return res.status(404).json({ "message": "Student Not Found" });
  }
  students[idx]={...students[idx],...req.body}
  saveStudents(students)
  res.status(200).json(students[idx])
});
app.delete("/students/:id",(req,res)=>{
    let students=getStudents()
    let id=req.params.id
    let updatedStudents=students.filter(x=>x.id!=id)
    saveStudents(updatedStudents)
    res.status(200).json({"message":"Student Deleted Successfully"})
})