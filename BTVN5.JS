let bookTitle = prompt("Nhập tên sách: ");
let publishYear = Number(prompt("Nhập năm xuất bản: "));
let currentYear = Number(prompt("Nhập năm hiện tại: "));
let bookAge = currentYear - publishYear;

console.log("Sách: ", bookTitle);
console.log("Năm xuất bản: ", publishYear);
console.log("Tuổi của sách: ", bookAge);