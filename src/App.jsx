import React, { useState } from 'react'

function App() {

  let [students, setStudents] = useState([
    { id: 1 , name: "ali"},
    { id: 2 , name: "vali"}
  ])

  let [newStudent, setNewStudent] = useState("")

function addstudent() {
  setStudents([...students , {id: Date.now(), name: newStudent}])
}

  function delet(id) {
setStudents(students.filter((item) => {
  if (item.id !== id) {
    return item
  }
}))
  }
  return (
 
<div className="box">
  <input
  type="text"
  value={newStudent}
  onChange={(e) => setNewStudent(e.target.value)}
/>
  <button className="add-btn" onClick={addstudent}>addStudent</button>

  {students.map((student) => (
    <div className="row" key={student.id}>
      <h2>{student.name}</h2>
      <button className="del-btn" onClick={() => delet(student.id)}>delet</button>
    </div>
  ))}
</div>
  )
}

export default App