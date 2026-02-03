// Xây dựng menu cho phép người dùng nhập lại nhiều lần 
let choice 
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"]

do {
    choice = +prompt(`--- THƯ VIỆN KHOA HỌC ---
    1. Xem danh sách
    2. Nhập sách mới
    3. Mượn sách (Xóa)
    4. Sửa tên sách
    5. Sắp xếp kệ
    0. Thoát` )

    switch (choice){

        case 1:
            console.log("==== Danh sách tên cuốn sách ====");
            for(let i = 0; i < books.length; i++){
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 2:
            // Lấy ra tên sách người dùng cần thêm
            const newBookName = prompt("Nhập tên cuốn sách mới");
            // thêm sách mói vào cuối mảng (push)
            books.push(newBookName);
            // In ra thông báo thêm mới thành công
            alert("Thêm sách thành công")
            break;

        case 3:
            // Nhập tên sách cần mượn
            const bookToBorrow = prompt("Nhập tên sách cần mượn")
            // Tìm kiếm sách (indexOf())
            const index = books.indexOf(bookToBorrow)
            // Kiểm tra điều kiện
            if(index !== -1){
                // in ra thông báo thành công
                alert(`Đã cho mượn sách ${books[index]}`)
                // nếu tìm thấy sẽ xoá sách khỏi mảng
                books.splice(index, 1)
            } else {
                // Nếu không tìm thấy
                alert("Không có sách trong kho")
            }
            break;

        case 4:
            // Nhập tên sách cần cập nhập
            const bookToupdate = prompt("Nhập tên sách cần chỉnh sửa")
            // Tìm kiếm sách cần cập nhập trong mảng
            const bookIndexToSearch = books.indexOf(bookToupdate)
            // Kiểm tra điều kiện
            if (bookIndexToSearch !== -1){  
                // Nếu có, thì nhập tên sách mới và tiến hành gán lại giá trị dựa vào index
                const newBookUpdate = prompt("Nhập tên sách mới")
                books[bookIndexToSearch] = newBookUpdate;  
                alert("Đã thêm thành công")
            } else {
                // Nếu không, in ra không tìm thấy tên sách
                alert("Không tìm thấy sách")
            }
            break;

        case 5:
            // Sử dụng hàm sort()
            books.sort()
            console.log("Mảng sau khi đã sắp xếp: ", books);
            break;

        case 0:
            alert("Thoát chương trình. Hẹn gặp lại!")
            break;

        default:
            alert("Lựa chọn không hợp lệ. Mời nhập lại")
            break;
    }

} while (choice !== 0);