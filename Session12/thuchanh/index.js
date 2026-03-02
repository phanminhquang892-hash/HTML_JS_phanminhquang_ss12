let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

const getTopStudentGender = (students) => {
    const studentsGender = students.filter(student => student.gender === "Nữ");
    return studentsGender.sort((max, min) => max.score - min.score );
     
}
console.log("Danh sách sv nữ :");
console.log(getTopStudentGender(students)); 


const getTopStudent = (students) => {
  const tottal = students.filter(student => student.score >= 5)
    .map(student => student.name);
  return tottal;
}

console.log("Danh sách sinh viên đạt 5.0:");
console.log(getTopStudent(students));

const avgStudentScore = (students) => {
    const totalGender = students.filter(students => students.gender === "Nam")
    const totalScore = totalGender.reduce((sum, student) => sum + student.score, 0);
    return (totalScore / totalGender.length).toFixed(1)
}
console.log("Điểm trung bình sv nam");
console.log(avgStudentScore(students));