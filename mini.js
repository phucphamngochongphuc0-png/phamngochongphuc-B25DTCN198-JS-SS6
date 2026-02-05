
let libraries = ["Toán", "Văn", "Anh"];
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

let loginCount = 0;
let isLoggedIn = false;

while (loginCount < 3) {
  let username = prompt("Nhập tên đăng nhập:");
  let password = prompt("Nhập mật khẩu:");

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    alert("Đăng nhập thành công!");
    isLoggedIn = true;
    break;
  } else {
    loginCount++;
    alert(`Sai thông tin! Bạn còn ${3 - loginCount} lần thử.`);
  }
}

if (!isLoggedIn) {
  alert("Tài khoản đã bị khóa!");
  throw new Error("Login Failed");
}

let running = true;

while (running) {
  let choice = prompt(
    `=== QUẢN LÝ THƯ VIỆN ===
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Mời bạn chọn chức năng (1-7):`
  );

  switch (choice) {
    
    case "1": {
      let input = prompt("Nhập tên sách, phân cách bằng dấu phẩy:");
      let newBooks = input.split(",");

      let count = 0;
      for (let book of newBooks) {
        let cleanBook = book.trim();
        if (cleanBook) {
          libraries.push(cleanBook);
          count++;
        }
      }

      alert(`Đã thêm ${count} cuốn sách vào kho.`);
      break;
    }

    case "2": {
      console.log("=== DANH SÁCH SÁCH ===");
      for (let i = 0; i < libraries.length; i++) {
        console.log(`${i + 1}. ${libraries[i]}`);
      }
      break;
    }


    case "3": {
      let keyword = prompt("Nhập tên sách cần tìm:").toLowerCase();

      let foundIndex = -1;
      for (let i = 0; i < libraries.length; i++) {
        if (libraries[i].toLowerCase() === keyword) {
          foundIndex = i;
          break;
        }
      }

      if (foundIndex !== -1) {
        alert(`Tìm thấy tại vị trí index: ${foundIndex}`);
      } else {
        alert("Không tìm thấy sách.");
      }
      break;
    }

    case "4": {
      let oldName = prompt("Nhập tên sách cũ:");
      let index = libraries.indexOf(oldName);

      if (index !== -1) {
        let newName = prompt("Nhập tên sách mới:");
        libraries[index] = newName;
        alert("Cập nhật sách thành công!");
      } else {
        alert("Sách không tồn tại!");
      }
      break;
    }

    case "5": {
      libraries.reverse();
      console.log("=== DANH SÁCH SAU KHI ĐẢO NGƯỢC ===");

      for (let index in libraries) {
        console.log(`${index}: ${libraries[index]}`);
      }
      break;
    }

    case "6": {
      let otherBranch = ["Sinh", "Hóa", "Sử"];
      libraries = libraries.concat(otherBranch);
      alert("Đã gộp kho sách thành công!");
      break;
    }

    case "7": {
      alert("Hẹn gặp lại!");
      running = false;
      break;
    }

    default:
      alert("Lựa chọn không hợp lệ!");
  }
}
