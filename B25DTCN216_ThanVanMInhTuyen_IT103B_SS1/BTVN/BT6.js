let nameBook = prompt("Nhập tên sách :");

let numbermicalOrder = prompt("Nhập số thứ tự sách trong thư viên: ");
let nameBookNew = nameBook.trim().toUpperCase();
let bookId = "LIB-" + nameBookNew + "-" + numbermicalOrder;
console.log(`
    Tên sách gốc:${nameBook}
    Mã sách sau chuẩn hóa:${bookId}
    
    `);
