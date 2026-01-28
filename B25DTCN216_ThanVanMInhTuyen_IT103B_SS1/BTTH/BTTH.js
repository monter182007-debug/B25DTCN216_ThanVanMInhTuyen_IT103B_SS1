let nameBook = prompt("Ten sach la: ");
let author = prompt("Ten tac gia la:");
let year = prompt("Nam xuat ban: ");
let priceTheBook = prompt("Gia tien 1 cuon: ");
let quantity = prompt("So luong nhap kho: ");

let nameBookNew = nameBook.trim().toUpperCase();
let authorNew = author.toUpperCase();
let numberRandom = Math.floor(Math.random() * 1000) + 1;
let bookId = authorNew.slice(0, 3) + year + "-" + numberRandom;
const yearNow = 2026;
let yearOldBook = yearNow - year;
let totalValue = +priceTheBook * +quantity;
let shelf = Math.floor(Math.random() * 10) + 1;

console.log(`
    -----Phiếu Nhập Kho ------
         Mã sách: ${bookId}
         Tên sách:${nameBookNew}
         Tác giả:${authorNew}
         Năm xuất bản:${year}
         Tuổi sách:${yearOldBook}
         Tổng giá trị:${totalValue}
         Ngăn kệ gợi ý:${shelf} 
    `);
