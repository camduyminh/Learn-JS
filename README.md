# 📘 GIÁO TRÌNH JAVASCRIPT CƠ BẢN: TỪ BIẾN ĐẾN CẤU TRÚC ĐIỀU KHIỂN

## Chương 1: Biến và Các Kiểu Dữ Liệu Cơ Bản

**Mục tiêu:** Hiểu cách máy tính lưu trữ thông tin và cách chúng ta gọi tên chúng.

### 1.1 Khái niệm về biến và Quy tắc đặt tên

**Biến (Variable):** Hãy tưởng tượng biến như một chiếc hộp có nhãn. Bạn để đồ vật vào hộp và dùng nhãn để tìm lại chúng. Trong lập trình, biến là một vùng nhớ trong máy tính được đặt tên, dùng để lưu trữ dữ liệu. Thay vì phải nhớ địa chỉ bộ nhớ (ví dụ: 0x7fff5fbff8ac), ta chỉ cần nhớ cái tên mà ta đã đặt.

```javascript
// Khai báo biến = "tạo chiếc hộp" và đặt nhãn cho nó
let hoTen = "Nguyễn Văn A"; // Tạo hộp tên "hoTen", bỏ chuỗi "Nguyễn Văn A" vào
let tuoi = 20; // Tạo hộp tên "tuoi", bỏ số 20 vào
```

**Quy tắc đặt tên (Naming Convention):**

- ✅ Sử dụng **camelCase**: viết thường chữ đầu, viết hoa chữ cái đầu của mỗi từ tiếp theo.
  ```javascript
  let userName = "Minh"; // ✅ Đúng - camelCase
  let userAge = 25; // ✅ Đúng - camelCase
  let isLoggedIn = true; // ✅ Đúng - camelCase
  ```
- ❌ Không bắt đầu bằng số:
  ```javascript
  let 1stName = "Minh";    // ❌ Sai - bắt đầu bằng số
  let first1Name = "Minh"; // ✅ Đúng - số ở giữa thì được
  ```
- ❌ Không chứa ký tự đặc biệt (ngoại trừ `_` và `$`):
  ```javascript
  let user-name = "Minh";  // ❌ Sai - chứa dấu gạch ngang
  let user_name = "Minh";  // ✅ Đúng - dấu gạch dưới được phép
  let $price = 100;        // ✅ Đúng - dấu $ được phép
  ```
- ⚠️ Có phân biệt chữ hoa và chữ thường:
  ```javascript
  let myName = "An";
  let MyName = "Bình";
  let MYNAME = "Cường";
  // Ba biến trên là BA biến KHÁC NHAU hoàn toàn!
  ```

### 1.2 So sánh `let` và `const`

| Đặc điểm           | `let`                                               | `const`                                       |
| ------------------ | --------------------------------------------------- | --------------------------------------------- |
| Ý nghĩa            | Khai báo biến có thể thay đổi giá trị.              | Khai báo hằng số (không thể gán lại).         |
| Sử dụng khi        | Cần cập nhật giá trị (biến đếm, kết quả tính toán). | Lưu các giá trị cố định (URL, cấu hình, tên). |
| Gán lại giá trị    | ✅ Được phép                                        | ❌ Không được phép                            |
| Khai báo không gán | ✅ `let x;` hợp lệ                                  | ❌ `const x;` sẽ BÁO LỖI                      |

**Ví dụ chi tiết với `let`:**

```javascript
let score = 0; // Bắt đầu với 0 điểm
console.log(score); // 0

score = 10; // Cập nhật điểm lên 10 → ĐƯỢC PHÉP
console.log(score); // 10

score = score + 5; // Cộng thêm 5 điểm
console.log(score); // 15
```

**Ví dụ chi tiết với `const`:**

```javascript
const PI = 3.14159; // Hằng số Pi - không bao giờ thay đổi
const APP_NAME = "MyApp"; // Tên ứng dụng - cố định
const BASE_URL = "https://api.example.com"; // URL gốc

PI = 3.14; // ❌ TypeError: Assignment to constant variable.
```

> 💡 **Mẹo:** Luôn ưu tiên dùng `const`. Chỉ dùng `let` khi bạn biết chắc giá trị sẽ thay đổi.

### 1.3 Kiểu dữ liệu cơ bản & Khai báo

JavaScript là ngôn ngữ **định kiểu động** (dynamically typed) — nghĩa là bạn không cần khai báo kiểu dữ liệu trước, JavaScript sẽ tự nhận biết. Tuy nhiên, hiểu rõ các kiểu dữ liệu giúp bạn tránh nhiều lỗi.

**a) Number (Số):**
Bao gồm cả số nguyên (integer) và số thập phân (float). JavaScript không phân biệt hai loại này.

```javascript
let soNguyen = 25; // Số nguyên
let soThapPhan = 3.14; // Số thập phân
let soAm = -10; // Số âm
let phepTinh = 10 + 5; // Kết quả phép tính cũng là Number → 15

console.log(typeof soNguyen); // "number"
console.log(typeof soThapPhan); // "number"
```

**b) String (Chuỗi):**
Là một dãy các ký tự, được bao bọc bởi dấu nháy đơn `' '`, nháy kép `" "`, hoặc backtick `` ` ` ``.

```javascript
let ho = "Nguyễn"; // Dùng nháy kép
let ten = "Văn A"; // Dùng nháy đơn
let loiChao = `Xin chào!`; // Dùng backtick (template literal)
let chuoiRong = ""; // Chuỗi rỗng - vẫn là string

console.log(typeof ho); // "string"
console.log(typeof chuoiRong); // "string"
```

> ⚠️ **Lưu ý quan trọng:** Số nằm trong dấu nháy sẽ trở thành chuỗi!
>
> ```javascript
> let a = 10; // Number
> let b = "10"; // String — KHÁC với số 10!
> console.log(typeof a); // "number"
> console.log(typeof b); // "string"
> ```

**c) Boolean (Luận lý):**
Chỉ có đúng hai giá trị: `true` (đúng) hoặc `false` (sai). Thường dùng để kiểm tra điều kiện.

```javascript
let dangHocSinh = true; // Đúng, đang là học sinh
let daTotNghiep = false; // Sai, chưa tốt nghiệp
let kiemTra = 10 > 5; // true — vì 10 lớn hơn 5
let kiemTra2 = 3 > 7; // false — vì 3 không lớn hơn 7

console.log(typeof dangHocSinh); // "boolean"
console.log(kiemTra); // true
```

### 1.4 Làm việc với `console.log`

`console.log()` là công cụ quan trọng nhất để "nói chuyện" với code. Nó in thông tin ra bảng điều khiển (Console) của trình duyệt hoặc terminal.

**Cách mở Console trên trình duyệt:** Nhấn `F12` hoặc `Ctrl + Shift + J` (Windows) / `Cmd + Option + J` (Mac).

```javascript
// 1. In một giá trị đơn giản
let x = 42;
console.log(x); // 42

// 2. In nhiều giá trị cùng lúc (phân cách bằng dấu phẩy)
let name = "An";
let age = 20;
console.log("Tên:", name, "- Tuổi:", age); // Tên: An - Tuổi: 20

// 3. Kiểm tra kiểu dữ liệu bằng typeof
console.log(typeof name); // "string"
console.log(typeof age); // "number"
console.log(typeof true); // "boolean"

// 4. In kết quả biểu thức
console.log(10 + 20); // 30
console.log("Xin" + " " + "chào"); // "Xin chào"
```

> 💡 **Mẹo Debug:** Khi bạn không chắc biến chứa giá trị gì, hãy `console.log` nó ra. Đây là cách debug đơn giản nhất!

---

#### Thực hành chương 1

**Bài 1 — Khai báo và in biến:**

```javascript
// TODO: Khai báo 3 biến sau và in từng biến ra console
// fullName → kiểu string, chứa họ tên của bạn
// age      → kiểu number, chứa tuổi của bạn
// isStudent → kiểu boolean, bạn có phải học sinh không?

// Sau đó in ra:
// console.log(fullName);
// console.log(age);
// console.log(isStudent);
```

**Bài 2 — Hiểu lỗi `const`:**

```javascript
// Chạy đoạn code sau và đọc lỗi trong Console:
const birthYear = 2005;
birthYear = 2006; // ← Dòng này sẽ gây lỗi gì? Tại sao?
```

**Bài 3 — Kiểm tra kiểu dữ liệu:**

```javascript
// TODO: In kiểu dữ liệu của 3 biến ở Bài 1
// Gợi ý: console.log(typeof tên_biến);
```

**Bài 4 — Ghép chuỗi:**

```javascript
// TODO: Dùng console.log để in câu:
// "Tôi là [fullName], năm nay [age] tuổi."
// Thử cả 2 cách: nối chuỗi bằng + và dùng template literal ``
```

---

## Chương 2: Tính Toán và Xử Lý Chuỗi

**Mục tiêu:** Thực hiện các phép tính và trình bày dữ liệu đẹp mắt.

### 2.1 Toán tử cơ bản

JavaScript hỗ trợ đầy đủ các phép toán số học quen thuộc:

| Toán tử | Ý nghĩa              | Ví dụ    | Kết quả    |
| ------- | -------------------- | -------- | ---------- |
| `+`     | Cộng                 | `10 + 3` | `13`       |
| `-`     | Trừ                  | `10 - 3` | `7`        |
| `*`     | Nhân                 | `10 * 3` | `30`       |
| `/`     | Chia                 | `10 / 3` | `3.333...` |
| `%`     | Chia lấy dư (modulo) | `10 % 3` | `1`        |
| `**`    | Lũy thừa             | `2 ** 3` | `8`        |

```javascript
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.3333333333333335
console.log(a % b); // 1  → 10 chia 3 dư 1
console.log(a ** b); // 1000 → 10 mũ 3
```

> 💡 **Toán tử `%` (modulo) rất hữu ích!**
>
> - Kiểm tra số chẵn/lẻ: `number % 2 === 0` → chẵn
> - Kiểm tra chia hết: `number % 5 === 0` → chia hết cho 5

**Toán tử gán kết hợp** — viết tắt cho các phép tính:

```javascript
let score = 100;
score += 10; // score = score + 10 → 110
score -= 20; // score = score - 20 → 90
score *= 2; // score = score * 2  → 180
score /= 3; // score = score / 3  → 60

console.log(score); // 60
```

### 2.2 Module `Math`

`Math` là một module (đối tượng) có sẵn trong JavaScript, cung cấp các hàm toán học mạnh mẽ mà bạn không cần cài đặt gì thêm.

**Các hàm làm tròn:**

```javascript
let x = 4.7;
let y = 4.2;

console.log(Math.round(x)); // 5   → Làm tròn tới số nguyên gần nhất (>= .5 → lên)
console.log(Math.round(y)); // 4   → (< .5 → xuống)

console.log(Math.floor(x)); // 4   → Luôn làm tròn XUỐNG ("sàn nhà")
console.log(Math.floor(y)); // 4

console.log(Math.ceil(x)); // 5   → Luôn làm tròn LÊN ("trần nhà")
console.log(Math.ceil(y)); // 5
```

**Các hàm hữu ích khác:**

```javascript
console.log(Math.abs(-15)); // 15    → Giá trị tuyệt đối
console.log(Math.max(3, 7, 2)); // 7     → Giá trị lớn nhất
console.log(Math.min(3, 7, 2)); // 2     → Giá trị nhỏ nhất
console.log(Math.sqrt(16)); // 4     → Căn bậc hai
console.log(Math.pow(2, 5)); // 32    → 2 mũ 5 (tương đương 2 ** 5)
```

**Tạo số ngẫu nhiên với `Math.random()`:**

`Math.random()` trả về số thập phân ngẫu nhiên từ 0 (bao gồm) đến 1 (không bao gồm).

```javascript
// Số ngẫu nhiên từ 0 đến < 1
console.log(Math.random()); // Ví dụ: 0.7423...

// Số nguyên ngẫu nhiên từ 0 đến 9
console.log(Math.floor(Math.random() * 10));

// Số nguyên ngẫu nhiên từ 1 đến 10 (công thức thông dụng)
console.log(Math.floor(Math.random() * 10) + 1);

// Công thức tổng quát: số nguyên ngẫu nhiên từ min đến max
// Math.floor(Math.random() * (max - min + 1)) + min
let min = 5;
let max = 20;
let random = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(random); // Số ngẫu nhiên từ 5 đến 20
```

### 2.3 Format String (Template Literals)

Template Literals sử dụng dấu backtick `` ` `` (phím bên trái số 1) thay cho nháy đơn/kép. Cho phép **nhúng biến** trực tiếp vào chuỗi bằng cú pháp `${biến}`.

**So sánh cách cũ và cách mới:**

```javascript
let userName = "Minh";
let age = 20;
let score = 8.5;

// ❌ Cách cũ: nối chuỗi bằng dấu +
console.log(
  "Chào " + userName + ", bạn " + age + " tuổi, đạt " + score + " điểm.",
);

// ✅ Cách mới: Template Literals — dễ đọc hơn rất nhiều!
console.log(`Chào ${userName}, bạn ${age} tuổi, đạt ${score} điểm.`);
```

**Có thể nhúng cả biểu thức tính toán:**

```javascript
let price = 150000;
let quantity = 3;
console.log(`Tổng tiền: ${price * quantity} VND`); // "Tổng tiền: 450000 VND"

let a = 10;
console.log(`${a} là số ${a % 2 === 0 ? "chẵn" : "lẻ"}`); // "10 là số chẵn"
```

**Chuỗi nhiều dòng:**

```javascript
// Template Literals hỗ trợ xuống dòng tự nhiên:
let message = `
  Xin chào ${userName}!
  Bạn đã đạt ${score} điểm.
  Xếp loại: Giỏi.
`;
console.log(message);
```

---

#### Thực hành chương 2

**Bài 1 — Tính hình chữ nhật:**

```javascript
// TODO: Khai báo width = 8, height = 5
// Tính và in chu vi (perimeter) và diện tích (area)
// Công thức: chu vi = (dài + rộng) * 2, diện tích = dài * rộng
```

**Bài 2 — Thực hành toán tử:**

```javascript
// TODO: Cho a = 7, b = 3
// In kết quả của: a + b, a - b, a * b, a / b, a % b
// Giải thích ý nghĩa của a % b
```

**Bài 3 — Làm tròn số:**

```javascript
// TODO: Làm tròn số 9.6 và 9.1 bằng cả 3 cách:
// Math.round(), Math.floor(), Math.ceil()
// In kết quả dạng: "round(9.6) = ..., floor(9.6) = ..., ceil(9.6) = ..."
```

**Bài 4 — Số ngẫu nhiên:**

```javascript
// TODO: Tạo số ngẫu nhiên từ 1 đến 10 và in ra
// Gợi ý: Math.floor(Math.random() * 10) + 1
```

**Bài 5 — Template Literals:**

```javascript
// TODO: Khai báo name = "An", score = 9
// Dùng template literals để in: "Bạn An đạt 9 điểm. Xếp loại: Giỏi."
```

---

## Chương 3: Cấu Trúc Điều Kiện & Logic

**Mục tiêu:** Giúp chương trình có khả năng "ra quyết định". Trong cuộc sống, bạn luôn đưa ra quyết định: "Nếu trời mưa thì mang ô, nếu không thì thôi". Lập trình cũng vậy!

### 3.1 Giá trị Boolean trong thực tế

Mọi cấu trúc điều kiện đều xoay quanh câu hỏi: **đúng hay sai?** (true or false).

```javascript
let daTotNghiep = true;
let dangLamViec = false;

// Phép so sánh luôn trả về boolean
console.log(10 > 5); // true
console.log(10 < 5); // false
console.log(10 === 10); // true
```

> 💡 **Giá trị "falsy" cần nhớ:** Trong JavaScript, các giá trị sau được coi là `false` khi đặt trong điều kiện: `false`, `0`, `""` (chuỗi rỗng), `null`, `undefined`, `NaN`.
> Tất cả các giá trị khác đều là **"truthy"** (được coi là `true`).

### 3.2 Toán tử so sánh

| Toán tử | Ý nghĩa                               | Ví dụ       | Kết quả |
| ------- | ------------------------------------- | ----------- | ------- |
| `==`    | So sánh giá trị (có ép kiểu)          | `5 == "5"`  | `true`  |
| `===`   | So sánh giá trị VÀ kiểu (nghiêm ngặt) | `5 === "5"` | `false` |
| `!=`    | Khác giá trị                          | `5 != "6"`  | `true`  |
| `!==`   | Khác giá trị HOẶC khác kiểu           | `5 !== "5"` | `true`  |
| `>`     | Lớn hơn                               | `10 > 5`    | `true`  |
| `<`     | Nhỏ hơn                               | `10 < 5`    | `false` |
| `>=`    | Lớn hơn hoặc bằng                     | `5 >= 5`    | `true`  |
| `<=`    | Nhỏ hơn hoặc bằng                     | `4 <= 5`    | `true`  |

```javascript
// ⚠️ Sự khác biệt quan trọng giữa == và ===
let soSanh1 = 5 == "5"; // true  → == chỉ so giá trị, tự ép "5" thành 5
let soSanh2 = 5 === "5"; // false → === so cả kiểu, number ≠ string

console.log(soSanh1); // true
console.log(soSanh2); // false

// 👉 LUÔN dùng === để tránh lỗi khó tìm!
```

### 3.3 Toán tử logic

Dùng để kết hợp nhiều điều kiện lại với nhau.

**`&&` (AND) — VÀ:** Cả hai vế đều phải `true` thì kết quả mới `true`.

```javascript
let age = 20;
let hasLicense = true;

// Cả 2 điều kiện đều đúng → true
console.log(age >= 18 && hasLicense === true); // true

// Một trong hai sai → false
console.log(age >= 18 && hasLicense === false); // false
```

**`||` (OR) — HOẶC:** Chỉ cần một vế `true` thì kết quả là `true`.

```javascript
let isWeekend = true;
let isHoliday = false;

// Ít nhất 1 cái đúng → true
console.log(isWeekend || isHoliday); // true

// Cả hai đều sai → false
console.log(false || false); // false
```

**`!` (NOT) — PHỦ ĐỊNH:** Đảo ngược giá trị boolean.

```javascript
let isRaining = true;
console.log(!isRaining); // false → đảo ngược true thành false

let isEmpty = false;
console.log(!isEmpty); // true  → đảo ngược false thành true
```

**Bảng chân lý tổng hợp:**
| A | B | A && B | A \|\| B | !A |
|---|---|---|---|---|
| true | true | true | true | false |
| true | false | false | true | false |
| false | true | false | true | true |
| false | false | false | false | true |

### 3.4 Cấu trúc rẽ nhánh `if` — `else if` — `else`

**a) Cấu trúc `if` đơn giản:**
Kiểm tra MỘT điều kiện. Nếu đúng → thực hiện, nếu sai → bỏ qua.

```javascript
let temperature = 38;

if (temperature > 37) {
  console.log("Bạn đang bị sốt!"); // ← Sẽ chạy vì 38 > 37
}
// Nếu temperature = 36, không in gì cả
```

**b) Cấu trúc `if...else`:**
Hai nhánh: đúng làm gì, sai làm gì.

```javascript
let age = 16;

if (age >= 18) {
  console.log("Bạn đủ tuổi bầu cử.");
} else {
  console.log("Bạn chưa đủ tuổi bầu cử."); // ← Chạy dòng này
}
```

**c) Cấu trúc `if...else if...else`:**
Nhiều nhánh, kiểm tra từ trên xuống, gặp điều kiện đúng đầu tiên thì dừng.

```javascript
let score = 7.5;

if (score >= 8) {
  console.log("Giỏi");
} else if (score >= 6.5) {
  console.log("Khá"); // ← Chạy dòng này (7.5 >= 6.5)
} else if (score >= 5) {
  console.log("Trung bình");
} else {
  console.log("Yếu");
}
```

> ⚠️ **Thứ tự điều kiện rất quan trọng!** Luôn kiểm tra điều kiện **khắt khe nhất trước** (từ lớn đến nhỏ hoặc từ đặc biệt đến chung).

**d) Cấu trúc `if` lồng nhau (Nested If):**
Đặt `if` bên trong `if` để kiểm tra các điều kiện con.

```javascript
let age = 20;
let hasId = true;
let hasTicket = true;

if (age >= 18) {
  console.log("Đủ tuổi.");

  if (hasId) {
    console.log("Có CMND/CCCD.");

    if (hasTicket) {
      console.log("✅ Cho phép vào!"); // ← Chạy dòng này
    } else {
      console.log("❌ Chưa có vé.");
    }
  } else {
    console.log("❌ Chưa có giấy tờ.");
  }
} else {
  console.log("❌ Chưa đủ tuổi.");
}
```

> 💡 **Mẹo:** Tránh lồng quá 2–3 cấp. Nếu cần nhiều hơn, hãy dùng `&&` để gộp điều kiện hoặc tách thành hàm riêng.

### 3.5 Cấu trúc `switch...case`

`switch` phù hợp khi bạn cần so sánh **MỘT biến** với **NHIỀU giá trị cụ thể** (thay vì viết quá nhiều `else if`).

**Cú pháp:**

```javascript
switch (biểu_thức) {
  case giá_trị_1:
    // Code chạy khi biểu_thức === giá_trị_1
    break; // ← BẮT BUỘC! Nếu quên sẽ "rơi" xuống case tiếp
  case giá_trị_2:
    // Code chạy khi biểu_thức === giá_trị_2
    break;
  default:
  // Code chạy khi không khớp case nào
}
```

**Ví dụ — In thứ trong tuần:**

```javascript
let day = 3;

switch (day) {
  case 1:
    console.log("Chủ nhật");
    break;
  case 2:
    console.log("Thứ Hai");
    break;
  case 3:
    console.log("Thứ Ba"); // ← Chạy dòng này
    break;
  case 4:
    console.log("Thứ Tư");
    break;
  case 5:
    console.log("Thứ Năm");
    break;
  case 6:
    console.log("Thứ Sáu");
    break;
  case 7:
    console.log("Thứ Bảy");
    break;
  default:
    console.log("Ngày không hợp lệ!");
}
```

> ⚠️ **Nếu quên `break` thì sao?** Code sẽ "rơi" (fall-through) xuống tất cả các `case` phía dưới cho đến khi gặp `break` hoặc hết `switch`.

### 3.6 Toán tử 3 ngôi (Ternary Operator)

Đây là cách viết **rút gọn** của `if...else` đơn giản chỉ trên **một dòng**.

**Cú pháp:**

```
điều_kiện ? giá_trị_khi_đúng : giá_trị_khi_sai
```

**So sánh với `if...else`:**

```javascript
let age = 20;

// Cách dài với if-else (4 dòng)
let message;
if (age >= 18) {
  message = "Đủ tuổi";
} else {
  message = "Chưa đủ tuổi";
}

// Cách ngắn với ternary (1 dòng) — kết quả GIỐNG HỆT
let message2 = age >= 18 ? "Đủ tuổi" : "Chưa đủ tuổi";

console.log(message); // "Đủ tuổi"
console.log(message2); // "Đủ tuổi"
```

**Có thể dùng trực tiếp trong `console.log` hoặc template literal:**

```javascript
let score = 7;
console.log(`Kết quả: ${score >= 5 ? "Đạt" : "Trượt"}`); // "Kết quả: Đạt"

let num = 15;
console.log(`${num} là số ${num % 2 === 0 ? "chẵn" : "lẻ"}`); // "15 là số lẻ"
```

> 💡 **Khi nào dùng ternary?** Chỉ khi logic đơn giản (1 điều kiện, 2 kết quả). Nếu phức tạp hơn, hãy dùng `if...else` cho dễ đọc.

---

#### Thực hành chương 3

**Bài 1 — Đạt/Trượt:**

```javascript
// TODO: Cho score = 6. In "Đạt" nếu score >= 5, ngược lại "Trượt"
```

**Bài 2 — Chẵn/Lẻ:**

```javascript
// TODO: Cho number = 13. Kiểm tra và in "13 là số lẻ" hoặc "13 là số chẵn"
// Gợi ý: dùng toán tử % (modulo)
```

**Bài 3 — Xếp loại học lực:**

```javascript
// TODO: Cho score = 7.2
// >= 8: "Giỏi", >= 6.5: "Khá", >= 5: "Trung bình", < 5: "Yếu"
// In kết quả dạng: "Điểm 7.2 - Xếp loại: Khá"
```

**Bài 4 — Switch thứ trong tuần:**

```javascript
// TODO: Cho day = 5. Dùng switch để in tên thứ tương ứng.
// 1 = Chủ nhật, 2 = Thứ Hai, ..., 7 = Thứ Bảy
```

**Bài 5 — Toán tử 3 ngôi:**

```javascript
// TODO: Cho age = 17.
// Dùng ternary operator để gán biến result = "Đủ tuổi" hoặc "Chưa đủ tuổi"
// In kết quả ra console
```

**Bài 6 — Điều kiện lồng nhau:**

```javascript
// TODO: Cho age = 20, hasId = true
// Nếu age >= 18:
//   Nếu hasId === true → in "✅ Cho vào"
//   Ngược lại → in "❌ Cần giấy tờ tùy thân"
// Ngược lại → in "❌ Chưa đủ tuổi"
```

---

## Chương 4: Kỹ năng Debug Logic

**Mục tiêu:** Học cách tìm và sửa lỗi trong code — kỹ năng quan trọng nhất của lập trình viên.

Khi code không chạy như ý, **đừng hoảng loạn**. Bug (lỗi) là điều bình thường — ngay cả lập trình viên giỏi nhất cũng gặp bug hàng ngày. Quan trọng là biết cách **tìm ra nguyên nhân**.

### 4.1 Các loại lỗi thường gặp

| Loại lỗi                         | Mô tả                                         | Ví dụ                                           |
| -------------------------------- | --------------------------------------------- | ----------------------------------------------- |
| **Syntax Error** (Lỗi cú pháp)   | Viết sai cú pháp, trình duyệt báo lỗi ngay    | Thiếu dấu `)`, thiếu `}`, viết sai tên hàm      |
| **Runtime Error** (Lỗi khi chạy) | Cú pháp đúng nhưng lỗi phát sinh khi chạy     | Chia cho 0, gọi biến chưa khai báo              |
| **Logic Error** (Lỗi logic)      | Code chạy không báo lỗi nhưng **kết quả sai** | Điều kiện sai, phép tính sai, so sánh nhầm kiểu |

> ⚠️ **Lỗi Logic là nguy hiểm nhất** vì trình duyệt KHÔNG báo lỗi — bạn phải tự phát hiện!

### 4.2 Debug bằng `console.log` — Phương pháp "soi" từng bước

**Bước 1: In biến TRƯỚC khi vào điều kiện**

```javascript
let score = "8"; // ← Lỗi: vô tình khai báo score là string

console.log("Giá trị score:", score); // "8" (string)
console.log("Kiểu dữ liệu:", typeof score); // "string" ← Phát hiện lỗi!

if (score >= 5) {
  console.log("Đạt"); // Vẫn in "Đạt" vì JS tự ép kiểu, nhưng tiềm ẩn lỗi
}
```

**Bước 2: In thông báo BÊN TRONG từng block `if`**

```javascript
let age = 20;
let hasId = false;

console.log("=== BẮT ĐẦU KIỂM TRA ===");

if (age >= 18) {
  console.log("→ Đã vào block: age >= 18"); // ← Xác nhận code chạy đến đây

  if (hasId) {
    console.log("→ Đã vào block: hasId = true");
    console.log("✅ Cho vào");
  } else {
    console.log("→ Đã vào block: hasId = false"); // ← Chạy dòng này
    console.log("❌ Cần giấy tờ");
  }
} else {
  console.log("→ Đã vào block: age < 18");
  console.log("❌ Chưa đủ tuổi");
}
```

**Bước 3: Kiểm tra kiểu dữ liệu bằng `typeof`**

```javascript
let input = "10"; // Giả sử nhận từ người dùng → luôn là STRING
let target = 10; // Số trong code → NUMBER

console.log(typeof input); // "string"
console.log(typeof target); // "number"

// So sánh lỏng (==): JS tự ép kiểu → có thể gây nhầm
console.log(input == target); // true  ← Có vẻ đúng nhưng NGUY HIỂM

// So sánh nghiêm ngặt (===): kiểm tra cả kiểu → an toàn hơn
console.log(input === target); // false ← Chính xác! Khác kiểu dữ liệu
```

### 4.3 Ví dụ debug thực tế: Tìm lỗi trong đoạn code

**Đoạn code có lỗi:**

```javascript
let price = 100;
let discount = "20"; // ← Bug: discount là string, không phải number

let finalPrice = price - discount; // JS tự ép kiểu → 80 (tình cờ đúng)
let total = price + discount; // ← BUG! Kết quả: "10020" (nối chuỗi!)

console.log("Giá sau giảm:", finalPrice); // 80
console.log("Tổng:", total); // "10020" ← SAI!
```

**Cách debug:**

```javascript
let price = 100;
let discount = "20";

// 🔍 Bước 1: Kiểm tra kiểu
console.log("price:", price, "| typeof:", typeof price); // number
console.log("discount:", discount, "| typeof:", typeof discount); // string ← TÌM RA LỖI!

// 🔧 Bước 2: Sửa lỗi — chuyển discount sang số
let discountNumber = Number(discount); // Hoặc parseInt(discount)
console.log(
  "discountNumber:",
  discountNumber,
  "| typeof:",
  typeof discountNumber,
); // number ✅

let total = price + discountNumber; // 120 ✅
console.log("Tổng:", total);
```

### 4.4 Checklist debug khi gặp lỗi

1. ✅ Đọc **thông báo lỗi** trong Console (nếu có) — nó cho biết dòng nào bị lỗi.
2. ✅ `console.log` giá trị biến **trước** dòng code bị nghi ngờ.
3. ✅ `console.log(typeof biến)` để kiểm tra kiểu dữ liệu.
4. ✅ Đặt `console.log("Checkpoint 1")` bên trong các block `if/else` để xem code chạy vào nhánh nào.
5. ✅ Kiểm tra lại dấu `=` (gán) và `===` (so sánh) — rất dễ nhầm!
6. ✅ Kiểm tra dấu `{}` có đóng mở đúng cặp không.

---

#### Thực hành chương 4

**Bài 1 — So sánh `==` và `===`:**

```javascript
// TODO: Gán input = "10" và target = 10
// So sánh bằng == và ===, in kết quả và giải thích tại sao khác nhau
```

**Bài 2 — Tìm lỗi logic:**

```javascript
// Đoạn code dưới đây có lỗi logic. Hãy dùng console.log để tìm và sửa:
let tuoi = 20;
let xepLoai;

if (tuoi >= 5) {
  xepLoai = "Trung bình";
} else if (tuoi >= 6.5) {
  xepLoai = "Khá"; // ← Dòng này có bao giờ chạy không? Tại sao?
} else if (tuoi >= 8) {
  xepLoai = "Giỏi";
} else {
  xepLoai = "Yếu";
}
console.log(xepLoai);
// Gợi ý: Thêm console.log vào từng block if để xem code chạy vào đâu
```

**Bài 3 — Debug phép tính sai:**

```javascript
// Code dưới đây cho kết quả sai. Hãy tìm nguyên nhân:
let a = "5";
let b = 3;
let tong = a + b;
console.log("Tổng:", tong); // Kết quả là gì? Tại sao? Sửa như thế nào?
```

---

## 🏆 Bài tập tổng hợp

> Các bài tập dưới đây kết hợp kiến thức từ **tất cả các chương**. Hãy thử tự làm trước khi xem gợi ý!

**Bài 1 — Máy tính cơ bản:**

```javascript
// Cho trước:
let x = 12;
let y = 4;
let operator = "+"; // Thử thay bằng "-", "*", "/"

// TODO: Dùng switch(operator) để tính kết quả
// In dạng: "12 + 4 = 16"
// Xử lý trường hợp chia cho 0 và operator không hợp lệ
```

**Bài 2 — Kiểm tra năm nhuận:**

```javascript
let year = 2024;

// TODO: Kiểm tra năm nhuận
// Quy tắc: Năm nhuận nếu:
//   - Chia hết cho 4 VÀ không chia hết cho 100
//   - HOẶC chia hết cho 400
// In: "2024 là năm nhuận" hoặc "2024 không phải năm nhuận"
// Gợi ý: dùng toán tử % và toán tử logic && , ||
```

**Bài 3 — Tính tiền điện bậc thang:**

```javascript
let kWh = 120;

// TODO: Tính tiền điện theo bậc thang:
// Bậc 1: 0–50 kWh     → 1.500đ/kWh
// Bậc 2: 51–100 kWh   → 1.800đ/kWh
// Bậc 3: trên 100 kWh → 2.500đ/kWh
//
// Ví dụ với 120 kWh:
//   Bậc 1: 50 * 1500           = 75.000đ
//   Bậc 2: 50 * 1800           = 90.000đ
//   Bậc 3: (120 - 100) * 2500  = 50.000đ
//   Tổng:                      = 215.000đ
//
// In: "Số điện: 120 kWh — Tổng tiền: 215000 VND"
```

**Bài 4 — Trò chơi đoán số:**

```javascript
// TODO:
// Bước 1: Tạo số ngẫu nhiên từ 1 đến 10 (gán vào biến secretNumber)
// Bước 2: Khai báo biến guess (giả lập người chơi đoán)
// Bước 3: So sánh guess với secretNumber:
//   - Nếu đúng → in "🎉 Chính xác!"
//   - Nếu guess > secretNumber → in "📉 Đoán cao quá!"
//   - Nếu guess < secretNumber → in "📈 Đoán thấp quá!"
// Luôn in: "Số bí mật là: ..."
```

**Bài 5 — Thẻ thông tin cá nhân:**

```javascript
let name = "Nguyễn Văn An";
let age = 17;
let isStudent = true;
let score = 7.8;

// TODO: Dùng template literals + ternary operator để in:
// ┌──────────────────────────────┐
// │  THẺ THÔNG TIN CÁ NHÂN      │
// │  Họ tên: Nguyễn Văn An       │
// │  Tuổi: 17                    │
// │  Trạng thái: Đang đi học     │  ← (nếu isStudent = false → "Đã nghỉ học")
// │  Điểm: 7.8 - Xếp loại: Khá  │
// └──────────────────────────────┘
```
