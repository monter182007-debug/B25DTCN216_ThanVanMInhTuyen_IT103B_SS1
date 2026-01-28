let nameBook = prompt("Nhập vào tên sách: ");
let yearBook = prompt("Nhập vào năm xuất bản sách: ");
const yearNow = 2026;

let oldYearBook = yearNow - +yearBook;
console.log(`
    Sách:${nameBook}
    Năm xuất bản:${yearBook}
    Tuổi của sách:${oldYearBook} năm
    
    `);
