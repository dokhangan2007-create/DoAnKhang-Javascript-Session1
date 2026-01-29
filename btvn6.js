let title = prompt("Nhập tên sách: ");
let orderNumber = Number(prompt("Nhập số thứ tự: "));
let standardized = title.trim().toUpperCase();
let bookCode = "LIB - " + standardized + " - " + orderNumber;

console.log("Tên sách gốc: ", title);
console.log("Mã sách sau chuẩn hóa: ", bookCode);