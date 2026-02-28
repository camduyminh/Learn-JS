// let x = 12;
// let y = 4;
// let operater = "+";
// let result;
// switch(operater) {
//     case "+":
//         result = x + y;
//         break;
//     case "-":
//         result = x - y;
//         break;
//     case "*":
//         result = x * y;
//         break;
//     case "/":
//         result = x / y;
//         break;
//     default:
//         console.log("Không hợp lệ");
// }
// console.log(`${x} + ${y} = ${result}`);

// let year = 2024;
// let isLeapYear;
// isLeapYear = ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0));
// console.log(isLeapYear ? `${year} là năm nhuận` : `${year} không phải năm nhuận`);

// let kWh = 120;
// let sum;
// if (kWh <= 50) {
//     sum = kWh * 1500;
// } else if (kWh <= 100) {
//     sum = 50 * 1500 + (kWh-50) * 1800;
// } else {
//     sum = 50 * 1500 + 50 * 1800 + (kWh-100) * 2500;
// }
// console.log(`Số điện: ${kWh} kWh, Tổng tiền: ${sum} VND`);

// let rand = Math.floor(Math.random() * 10) + 1;
// let count = 0;
// let guess;
// do {
//     guess = parseInt(prompt("Hãy đoán một số từ 1 đến 10:"));
//     if (guess < rand) {
//         console.log("📈 Đoán thấp quá!");
//     } else if (guess > rand) {
//         console.log("📉 Đoán cao quá!");
//     } else {
//         console.log("🎉 Chúc mừng! Bạn đã đoán đúng!");
//     }
// } while (guess !== rand);
// console.log(`Số bí mật là: ${rand}`);

let name = "Nguyễn Văn An";
let age = 17;
let isStudent = true;
let score = 7.8;
let status = isStudent ? "Đang đi học" : "Đã nghỉ học";
let rank;
if (score >= 8) {
    rank = "Giỏi";
} else if (score >= 6.5) {
    rank = "Khá";
} else if (score >= 5) {
    rank = "Trung bình";
} else {
    rank = "Yếu";
}
console.log(`┌──────────────────────────────┐
│  THẺ THÔNG TIN CÁ NHÂN      │
│  Họ tên: ${name}       │  
│  Tuổi: ${age}                    │
│  Trạng thái: ${status}     │
│  Điểm: ${score} - Xếp loại: ${rank}  │
└──────────────────────────────┘`);