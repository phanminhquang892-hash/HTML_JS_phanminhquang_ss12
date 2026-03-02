const students = [
  { id: "S01", name: "Nguyen Van A", age: 19, gpa: 8.9, status: "active" },
  { id: "S02", name: "Tran Thi B", age: 18, gpa: 7.5, status: "active" },
  { id: "S03", name: "Le Van C", age: 21, gpa: 6.2, status: "active" },
  { id: "S04", name: "Pham Thi D", age: 20, gpa: 0, status: "inactive" },
  { id: "S05", name: "Hoang Van E", age: 22, gpa: 2.8, status: "active" },
  { id: "S06", name: "Do Thi F", age: 17, gpa: 9.1, status: "active" },
  { id: "S07", name: "Bui Van G", age: 25, gpa: 4.9, status: "inactive" },
  { id: "S08", name: "Vu Thi H", age: 23, gpa: 8.4, status: "active" },
  { id: "S09", name: "Dang Van I", age: 28, gpa: 7.0, status: "active" },
  { id: "S10", name: "Nguyen Thi K", age: 16, gpa: 5.5, status: "active" },
];


// Create Student
const createStudent = () => {
  let id =null;
  while (!id) {
    let input = prompt("Nhập ID (Duy nhất , ví dụ S01)");
    if(input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    input = input.trim();
    if (input === "") {
      alert("ID không được để trống!");
      continue;
    }
    if (students.some(student => student.id === input)) {
      alert("ID đã tồn tại!");
      continue;
    }
    id = input;
  }

  let name = null;
  while (!name) {
    let input = prompt("Nhập tên :");
    if(input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    input = input.trim();
    if (input === "") {
      alert("Tên không được để trống!");
      continue;
    }
    name = input;
  }

  let age = null;
  while (!age) {
    let input = prompt("Nhập tuổi (16-60)");
    if(input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    input = input.trim();
    if (input === "") {
      alert("Tuổi không được để trống!");
      continue;
    }
    if (isNaN(input) || input < 16 || input > 60) {
      alert("Tuổi phải trong khoảng 16-60!");
      continue;
    }
    age = +input;
  }
  let gpa = null;
  while (!gpa) {
    let input = prompt("Nhập điểm trung bình (0-10)");
    if(input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    input = input.trim();
    if (input === "") {
      alert("Điểm trung bình không được để trống!");
      continue;
    }
    if (isNaN(input) || input < 0 || input > 10) {
      alert("Điểm trung bình phải trong khoảng 0-10!");
      continue;
    }
    gpa = +input;
  }

  let status = null;
  while (!status) {
    let input = prompt("Nhập trạng thái (active || inactive)");
    if(input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    input = input.trim();
    if (input === "") {
      alert("Trạng thái không được để trống!");
      continue;
    }
    if (input !== "active" && input !== "inactive") {
      alert("Trạng thái phải là 'active' hoặc 'inactive'!");
      continue;
    }
    status = input;
  }

  let newStudent = {
    id: id,
    name: name,
    age: age,
    gpa: gpa,
    status: status
  };
  students.push(newStudent);
  alert(`Thêm mới thành công: ID: ${id}, Tên: ${name}`);
}

// Update Student
const updateStudent = () => {
  let id = null;
  let student = null;

  while (!id) {
    let newId = prompt("Nhập ID cần cập nhật (ví dụ S01)");

    if (newId === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }
    newId = newId.trim();

    if (newId === "") {
      alert("ID không được để trống!");
      continue;
    }

    student = students.find(student => student.id === newId);

    if (!student) {
      alert("ID không tồn tại!");
      continue;
    }
    id = newId;
  }
  let name = null;
  while (!name) {
    let newName = prompt("Nhập Họ Tên mới (bỏ trống để giữ nguyên)");

    if (newName === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }

    newName = newName.trim();

    if (newName === "") {
      name = student.name; 
      break;
    }

    name = newName;
  }
  let age = null;
  while (!age) {
    let newAge = prompt("Nhập tuổi mới (16-60, bỏ trống để giữ nguyên)");

    if (newAge === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }

    newAge = newAge.trim();

    if (newAge === "") {
      age = student.age;
      break;
    }

    if (isNaN(newAge) || +newAge < 16 || +newAge > 60) {
      alert("Tuổi phải trong khoảng 16-60!");
      continue;
    }

    age = +newAge;
  }

  let gpa = null;
  while (!gpa) {
    let newGpa = prompt("Nhập điểm trung bình mới (0-10, bỏ trống để giữ nguyên)");

    if (newGpa === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }

    newGpa = newGpa.trim();

    if (newGpa === "") {
      gpa = student.gpa; 
      break;
    }

    if (isNaN(newGpa) || +newGpa < 0 || +newGpa > 10) {
      alert("Điểm trung bình phải trong khoảng 0-10!");
      continue;
    }

    gpa = +newGpa;
  }

  let status = null;
  while (!status) {
    let newStatus = prompt("Nhập trạng thái mới (active || inactive, bỏ trống để giữ nguyên)");

    if (newStatus === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }

    newStatus = newStatus.trim();

    if (newStatus === "") {
      status = student.status; 
      break;
    }

    if (newStatus !== "active" && newStatus !== "inactive") {
      alert("Trạng thái phải là 'active' hoặc 'inactive'!");
      continue;
    }

    status = newStatus;
  }
  student.name = name;
  student.age = age;
  student.gpa = gpa;
  student.status = status;

  alert(`Cập nhật thành công: ID ${id}`);
};



// Soft Delete Student
const softDeleteStudent = () => {
  let id = null;
  let student = null;
  while (!id) {
  const idDelete = prompt("Nhập ID cần soft Delete: ");
  if (idDelete === null) {
    alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
    continue;
  }
  id = idDelete.trim();
  if (id === "") {
    alert("ID không được để trống!");
    continue;
  }
  const student = students.find(student => student.id === id);
  if (!student) {
    alert("ID không tồn tại!");
    return;
  }
  if (student.status === "inactive") {
    alert("Học sinh đã bị vô hiệu hóa trước đó!");
    continue;
  }
  const check = confirm(`Bạn có chắc chắn muốn soft delete học sinh ${idDelete} - ${student.name} ?`);
  if (!check) {
    alert("Hủy bỏ soft delete!");
    return;
  }

  student.status = "inactive";
  alert(`Soft Delete thành công: ID ${id}`);
  }
}


// Restore Student
const restoreStudent = () => {
  let id = null;
  let student = null;
  while (!id) {
    let restoreId = prompt("Nhập ID cần Restore:");
    if (restoreId === null) {
      alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
      continue;
    }
    id = restoreId.trim();
    if (id === "") {
      alert("ID không được để trống!");
      continue;
    }
    const student = students.find(student => student.id === id);
    if (!student) {
      alert("ID không tồn tại!");
      return;
    }
    if (student.status !== "inactive") {
      alert("Sinh viên không bị vô hiệu hóa!");
      return;
    }
  }
  const check = confirm(`Bạn có chắc chắn muốn restore học sinh ${id} - ${student.name} ?`);
  if (!check) {
    alert("Hủy bỏ restore!");
    return;
  }

  student.status = "active";
  alert(`Restore thành công: ID ${id}`);
}


// View Students
const viewStudents = () => {
  let searchName = prompt("Search theo tên (bỏ trống nếu không):");
  if (searchName === null) {
    return alert("Lựa chọn không hợp lệ. Vui lòng thử lại!");
  }
  searchName = searchName.trim().toLowerCase();

  let result = [...students];

  if (searchName !== "") {
  result = result.filter(student =>
    student.name.toLowerCase().includes(searchName)
  );
}

  let filterStatus = prompt('Filter status: "all" / "active" / "inactive" (bỏ trống = all):');
  if (filterStatus === null) return;
  filterStatus = filterStatus.trim().toLowerCase();
  if (filterStatus === "") filterStatus = "all";

  let sortGPA = prompt('Sort GPA: "asc" / "desc" (bỏ trống = desc):');
  if (sortGPA === null) return;
  sortGPA = sortGPA.trim().toLowerCase();
  if (sortGPA === "") sortGPA = "desc";

  let pageSizeStudent = prompt("Page size (bỏ trống = 5):");
  if (pageSizeStudent === null) return;
  pageSizeStudent = pageSizeStudent.trim();
  let pageSize = pageSizeStudent === "" ? 5 : +pageSizeStudent;

  if (isNaN(pageSize) || pageSize <= 0) {
    alert("Page size không hợp lệ!");
    return;
  }
}


// Analytics Dashboard
const analyticsDashboard = () => {
  alert("Đã in Analytics Dashboard ra console!");
  console.log("Analytics Dashboard:");
  console.log("Total Students:", students.length);
  const activeStudents = students.filter(s => s.status === "active");
  const inactiveStudents = students.filter(s => s.status === "inactive");
  console.log("Active Students:", activeStudents.length);
  console.log("Inactive Students:", inactiveStudents.length);
}


let choice;
const main = () => {
  do {
    const input = prompt(`
    ======= STUDENT MANGEMENT ADVANCDE =======
        1. Create Student
        2. Update Student
        3. Soft Delete Student
        4. Restore Student
        5. View Students
        6. Analytics Dashboard
        0. Exit
    ==========================================
      Select function (0-6):
    `);

    if (input === null) {
      alert("Lựa chọn không hợp lệ . Vui lòng thử lại!");
      continue;
    }
    const value = input.trim();
    if (input === "") {
      alert("Lựa chọn không hợp lệ vui lòng chọn lại!");
      continue;
    }
    choice = +value;

    switch (choice) {
      case 1:
        createStudent();
        break;
      case 2:
        updateStudent();
        break;
      case 3:
        softDeleteStudent();
        break;
      case 4:
        restoreStudent();
        break;
      case 5:
        viewStudents();
        break;
      case 6:
        analyticsDashboard();
        break;
      case 0:
        alert("Tạm biệt!");
        return;
      default:
        alert("Lựa chọn không hợp lệ vui lòng chọn lại!");
    }

  } while (choice !== 0);
}
main();
