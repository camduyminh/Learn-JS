// let fullName = "Cam Duy Minh";
// let age = 17;
// let isStudent = true;

// console.log(fullName);
// console.log(age);
// console.log(isStudent);

// let birthYear = 2005;
// birthYear = 2006; 

// console.log(typeof fullName); // string
// console.log(typeof age); // number
// console.log(typeof isStudent); // boolean

// console.log("Tôi là " + fullName + ", năm nay tôi " + age + " tuổi");
// console.log(`Tôi là ${fullName}, năm nay tôi ${age} tuổi`);

// let width = 8;
// let height = 5;

// let area = width * height; 
// let perimeter = 2 * (width + height);

// console.log(`Diện tích hình chữ nhật là: ${area}`);
// console.log(`Chu vi hình chữ nhật là: ${perimeter}`);

// let a = 7;
// let b = 3;

// let sum = a + b;
// let difference = a - b;
// let product = a * b;
// let quotient = a / b; 
// let remainder = a % b;
// console.log(`Tổng của ${a} và ${b} là: ${sum}`);
// console.log(`Hiệu của ${a} và ${b} là: ${difference}`);
// console.log(`Tích của ${a} và ${b} là: ${product}`);
// console.log(`Thương của ${a} và ${b} là: ${quotient}`);
// console.log(`Phần dư của ${a} chia cho ${b} là: ${remainder}`);

// console.log(`round(9.6) = ${Math.round(9.6)}, floor(9.6) = ${Math.floor(9.6)}, ceil(9.6) = ${Math.ceil(9.6)}`);
// console.log(`round(9.1) = ${Math.round(9.1)}, floor(9.1) = ${Math.floor(9.1)}, ceil(9.1) = ${Math.ceil(9.1)}`);

// console.log(Math.floor(Math.random() * 10) + 1); // Sinh số ngẫu nhiên từ 1 đến 10

// let name = "An";
// let score = 9;
// console.log(`Học sinh ${name} đạt điểm ${score} và được xếp loại: Giỏi`);

// let score = 6;
// if (score >= 5) {
//     console.log("Đạt"); 
// } else {
//     console.log("Trượt");
// }

// let num = 13;
// if (num % 2 === 0) {
//     console.log(`${num} là số chẵn`);
// } else {
//     console.log(`${num} là số lẻ`);
// }

// let score = 7.2;
// let rank;
// if (score >= 8) {
//     rank = "Giỏi";
// } else if (score >= 6.5) {
//     rank = "Khá";
// } else if (score >= 5) {
//     rank = "Trung bình";
// } else {
//     rank = "Yếu";
// }
// console.log(`Điểm ${score} - Xếp loại: ${rank}`);

// let day = 5;
// switch (day) {
//     case 1:
//         console.log("Hôm nay là Chủ Nhật");
//         break;
//     case 2:
//         console.log("Hôm nay là thứ Hai");
//         break;
//     case 3:
//         console.log("Hôm nay là thứ Ba");
//         break;
//     case 4:
//         console.log("Hôm nay là thứ Tư");
//         break;
//     case 5:
//         console.log("Hôm nay là thứ Năm");
//         break;
//     case 6:
//         console.log("Hôm nay là thứ Sáu");
//         break;
//     case 7:
//         console.log("Hôm nay là thứ Bảy");
//         break;
//     default:
//         console.log("Không hợp lệ");
// }

// let age = 17;
// let isAdult = (age >= 18) ? "Đủ tuổi" : "Chưa đủ tuổi";
// console.log(isAdult);

let age = 20;
let hasId = true;
if (age >= 18) {
    if (hasId) {
        console.log("✅ Cho vào");
    } else {
        console.log("❌ Không có giấy tờ tùy thân");
    }
} else {
    console.log("❌ Chưa đủ tuổi");
}