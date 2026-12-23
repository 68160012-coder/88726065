
// ===== 1. ทดสอบการเชื่อมต่อ JavaScript =====
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");


// ===== 2. ประกาศตัวแปรเก็บข้อมูลส่วนตัว =====
const fullName = "นายวรปรัชญ์ น้อยจ่ายสิน";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);


// ===== 3. ฟังก์ชันคำนวณเกรด =====
function getGrade(score) {
    if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

// ทดสอบคะแนน 5 ค่า
console.log(getGrade(95)); // A
console.log(getGrade(85)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F

// ตรวจสอบค่าขอบ
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// ===== 4. วนซ้ำแสดงรายวิชาที่สนใจ =====
for (let i = 0; i < favoriteSubjects.length; i++) {
    console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
