let originalNameBook = prompt("Nhập vào tên cuốn sách: ");
let nameUpperCaseBook = originalNameBook.toUpperCase();
let nameLowerCaseBook = originalNameBook.toLowerCase();
console.log(`
    Tên gốc:${originalNameBook}
    Tên viết thường:${nameLowerCaseBook}
    Tên viết hoa:${nameUpperCaseBook}
    `);
