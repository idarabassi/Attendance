
let students = [];
for (let i = 1; i <= 50; i++) {
  students.push({ name: `Student ${i}`, attendance: "absent" });
}


function markAttendance(studentIndex, status) {
  if (studentIndex < 0 || studentIndex >= students.length) {
    console.log("Invalid student number!");
    return;
  }

  students[studentIndex].attendance = status;
  console.log(`${students[studentIndex].name} marked as ${status}.`);
}


function displayAttendance() {
  console.log("==== Attendance List ====");
  for (let i = 0; i < students.length; i++) {
    console.log(`${students[i].name}: ${students[i].attendance}`);
  }

markAttendance(0, "present");
markAttendance(3, "present");
markAttendance(5, "present");

displayAttendance();


}
