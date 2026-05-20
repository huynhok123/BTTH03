// ===== STRING — Chuỗi =====
let hoTen = "Nguyễn Văn A"; // Dùng dấu ""
let diaChi = "Hà Nội"; // Dùng dấu ''
let loiChao = `Xin chào ${hoTen}`; // Dùng backtick (template literal)

console.log(typeof hoTen); // "string"
console.log(loiChao); // "Xin chào Nguyễn Văn A"

// ===== NUMBER — Số =====
let soNguyen = 42;
let soThuc = 3.14;
let am = -10;
let voCuc = Infinity;

console.log(typeof soNguyen); // "number"

// ===== BOOLEAN — Đúng/Sai =====
let laTrue = true;
let laFalse = false;

console.log(typeof laTrue); // "boolean"

// ===== NULL & UNDEFINED =====
let giaTriNull = null; // "không có gì" (cố tình)
let chuaGanGiaTri; // undefined (chưa gán)

console.log(typeof giaTriNull); // "object" (bug nổi tiếng của JS!)
console.log(typeof chuaGanGiaTri); // "undefined"

// ===== Kiểm tra kiểu =====
console.log("42 là:", typeof 42); // number
console.log("'42' là:", typeof "42"); // string
console.log("true là:", typeof true); // boolean

// TODO: Khai báo các biến sau
// 1. Tên môn học (string)
// 2. Số tín chỉ (number)
// 3. Có phải bắt buộc không? (boolean)
// 4. Điểm số (number, chưa có → undefined)

let tenMonHoc = "";
console.log(typeof tenMonHoc);
let soTinChi = 8;
console.log(typeof soTinChi);
let coBatBuocKhong = false;
console.log(typeof coBatBuocKhong);
let diemSo;
console.log(typeof diemSo);
