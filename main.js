//Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}


let product1 = new Product(1, "Áo thun", 150000, 20, "Thời trang", false);
let product2 = new Product(2, "Laptop Dell", 18000000, 5, "Công nghệ", true);
let product3 = new Product(
  3,
  "Nồi chiên không dầu",
  2500000,
  8,
  "Gia dụng",
  true,
);
let product4 = new Product(4, "Sách JavaScript", 180000, 0, "Sách", true);
let product5 = new Product(7, "Đồng hồ Rolex", 80000000, 2, "Accessories", true);
let product6 = new Product(8, "Túi LV", 45000000, 1, "Accessories", false);

//Câu 2
console.log("------------2--------------------------")
const products = [product1, product2, product3, product4, product5, product6];
console.log(products);

//Câu 3

const nameAndPriceList = products.map((product) => ({
  name: product.name,
  price: product.price,
}));
console.log("------------3--------------------------")
console.log(nameAndPriceList)

//Câu 4
const inStockProducts = products.filter((product) => product.quantity > 0);
console.log("------------4--------------------------")
console.log(inStockProducts)

// Câu 5

const hasExpensiveProduct = products.some(
  (product) => product.price > 30000000,
);
console.log("------------5--------------------------")
console.log(hasExpensiveProduct)

// Câu 6
const allAccessoriesAvailable = products
  .filter((product) => product.category === "Accessories")
  .every((product) => product.isAvailable === true);
console.log("------------6--------------------------")
console.log(allAccessoriesAvailable);

// Câu 7
const totalInventoryValue = products.reduce(
  (total, product) => total + product.price * product.quantity,
  0,
);
console.log("------------7--------------------------")
console.log(totalInventoryValue);

// Câu 8
console.log("------------8--------------------------")
for (const product of products) {
  const status = product.isAvailable ? "Đang bán" : "Ngừng bán";

  console.log(
    `Tên: ${product.name} | Danh mục: ${product.category} | Trạng thái: ${status}`,
  );
}

// Câu 9

console.log("------------9--------------------------")
for (const key in product1) {
  console.log(`${key}: ${product1[key]}`);
}

// Câu 10
const productNamesInStockAndAvailable = products
  .filter((product) => product.isAvailable === true && product.quantity > 0)
  .map((product) => product.name);
console.log("------------10--------------------------")
console.log(productNamesInStockAndAvailable)
