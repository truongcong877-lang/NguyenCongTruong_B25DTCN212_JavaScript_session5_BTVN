// Cú pháp khai báo mảng
// Quy tắc đặt tên mảng: list+Tên_đối_tượng (listProduct, listUser)
//  hoặc thêm hậu tối (s, es) (users, products, numbers, branches)
const numbers = [1, 2, 3, 4, 5, 6]
console.log("numbers: ", numbers);

// Cách lấy độ dài mảng
console.log("Độ dài của mảng: ", numbers.length);

// Cách truy xuất vào phần tử trong mảng
console.log("Phần tử nằm ở vị trí số 2: ", numbers[2]);

// Duyệt mảng
let total = 0;
for(let i = 0; i < numbers.length; i++){
    console.log("number = ", numbers[i]);
    total += numbers[i];
}

console.log("Total: ", total);

const str = "Nguyễn Văn Nam An Khánh";
// Chuyển đổi từ mảng thành chuỗi 
const strConvertToArray = str.split(" ")
console.log("strConvertToArray: ", strConvertToArray);
console.log("Tên trong chuỗi họ và tên: ", strConvertToArray[strConvertToArray.length - 1]);

// Chuyển đổi từ chuỗi thành mảng
const paragraph = ["Xin", "chào", "các", "bạn"]
const strConvertToString = paragraph.join(" ")
console.log("strConvertToString: ", strConvertToString);


const fruits = ["Cam", "Xoài", "Bưởi", "Mận"]

// Các thao tác cơ bản với mảng (CRUD)
// 1. C - Create (Thêm phần tử vào mảng)
// 1.1. Thêm phần tử vào cuối mảng
fruits.push("Đào", "Chuối", "Dưa hấu");
// fruits.push("Chuối");
// fruits.push("Dưa hấu");
console.log("mảng fruits sau khi push: ", fruits);

// 1.2. Thêm phần tử vào đầu mảng
fruits.unshift("Cà chua");
console.log("Mảng fruits sau khi unshift: ", fruits);

// 1.3. Thêm phần tử vị trí bất kỳ
fruits.splice(1, 0, "Sầu riêng");
console.log("Mảng fruits sau khi thêm vào vị trí bất kỳ: ", fruits);

// 2. R - Read (Đọc hoặc duyệt mảng)
for(let i = 0; i < fruits.length; i++){
    console.log("fruits = ", fruits[i]);
}

// 3. U - Update (cập nhập phần tử trong mảng)
fruits[1] = "Mít thái"
console.log("Mảng fruits sau khi cập nhập: ", fruits);

// 4. D - Delete (Xoá phần tử trong mảng)
// 4.1 Xoá phần tử ở cuối mảng
const elementDeleteedEnd = fruits.pop();
console.log("Mảng fruits sau khi pop: ", fruits);
console.log("Phần tử vừa bị xoá ở cuối mảng: ", elementDeleteedEnd);
// 4.2 Xoá phần tử ở đầu mảng
const elementDeleteedStart = fruits.shift();
console.log("Mảng fruits sau khi shift: ", fruits);
console.log("Phần tử vừa bị xoá ở đầu mảng: ", elementDeleteedStart);

// 4.3 Xoá phần tử ở vị trí cụ thể
const resultDeleteedPosition = fruits.splice(3, 1)
console.log("Mảng fruits sau khi xoá ở vị trí cụ thể: ", fruits);

// 5. Sắp xếp
fruits.sort()
console.log("Mảng sau khi được sắp xếp: ", fruits);

// 6.Tìm kiếm
console.log("Vị trí của Mận trong mảng: ", fruits.indexOf("Mận"));

// Cho 2 mảng firstNumbers và secondNumber, hãy nối 2 mảng lại với nhau để tạo 1 mảng mới
let firstNumbers = [1, 2, 3, 4, 5]
let secondNumber = [6, 7, 8, 9, 10]
let result = firstNumbers.concat(secondNumber)
console.log("Mảng đã nối: ", result);

// Cắt các phần tử trong mảng để trả về 1 mảng mới bắt đầu từ vị trí 0 đến 5
const numberdemos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let page = 1
let limit = 5

let start = limit * (page - 1)

// Nếu page = 1 => start = 5 * (1 - 1) = 0; end = 5 * 1 = 5
// Nếu page = 2 => start = 5 * (2 - 1) = 5; end = 5 * 2 = 10

let end = limit * page
let numberSlices = numberdemos.slice(start, end)
console.log(numberSlices);
