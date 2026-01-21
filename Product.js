// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products gồm ít nhất 6 sản phẩm, thuộc tối thiểu 2 danh mục khác nhau
const products = [
    new Product(1, "iPhone 15 Pro", 25000000, 15, "Electronics", true),
    new Product(2, "Samsung Galaxy S24", 22000000, 20, "Electronics", true),
    new Product(3, "MacBook Pro M3", 45000000, 8, "Electronics", false),
    new Product(4, "AirPods Pro", 6000000, 0, "Accessories", true),
    new Product(5, "Samsung Watch 6", 8000000, 12, "Accessories", true),
    new Product(6, "USB-C Cable", 500000, 50, "Accessories", true),
    new Product(7, "Leather Case", 1200000, 5, "Accessories", false),
    new Product(8, "iPad Air", 18000000, 10, "Electronics", true),
];

// Câu 3: Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
const productNamePrice = products.map((product) => ({
    name: product.name,
    price: product.price,
}));

console.log("Câu 3 - Mảng chứa name và price:");
console.log(productNamePrice);
console.log("\n");

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho
const inStockProducts = products.filter((product) => product.quantity > 0);

console.log("Câu 4 - Sản phẩm còn hàng trong kho:");
console.log(inStockProducts);
console.log("\n");

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30.000.000 hay không
const hasExpensiveProduct = products.some((product) => product.price > 30000000);

console.log("Câu 5 - Có sản phẩm giá trên 30.000.000:");
console.log(hasExpensiveProduct);
console.log("\n");

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
const allAccessoriesAvailable = products.filter((product) => product.category === "Accessories").every((product) => product.isAvailable === true);

console.log("Câu 6 - Tất cả sản phẩm Accessories đang được bán:");
console.log(allAccessoriesAvailable);
console.log("\n");

// Câu 7: Tính tổng giá trị kho hàng
const totalInventoryValue = products.reduce((total, product) => {
    return total + product.price * product.quantity;
}, 0);

console.log("Câu 7 - Tổng giá trị kho hàng:");
console.log(totalInventoryValue.toLocaleString("vi-VN") + " VNĐ");
console.log("\n");

// Câu 8: Dùng for...of duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log("Câu 8 - Danh sách sản phẩm:");
for (const product of products) {
    const status = product.isAvailable ? "Còn bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}
console.log("\n");

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
console.log("Câu 9 - In ra tên thuộc tính và giá trị:");
const sampleProduct = products[0];
for (const key in sampleProduct) {
    console.log(`${key}: ${sampleProduct[key]}`);
}
console.log("\n");

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const availableProductNames = products
    .filter(function (product) {
        return product.isAvailable && product.quantity > 0;
    })
    .map(function (product) {
        return product.name;
    });

console.log("Câu 10 - Sản phẩm đang bán và còn hàng:");
console.log(availableProductNames);
