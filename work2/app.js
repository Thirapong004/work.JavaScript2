// Step 1: เตรียม Array ผลไม้
let fruits = ["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"];

// Step 2: ตรวจสอบสมาชิกและต่อเป็น String
console.log(fruits.includes("ทุเรียน")); // ผลลัพธ์: true
console.log(fruits.includes("ส้ม")); // ผลลัพธ์: false
console.log(fruits.join(" / ")); // ผลลัพธ์: มะม่วง / ทุเรียน / มังคุด / เงาะ

// Step 3: สลับลำดับและตัดบางส่วนของ Array
fruits.reverse();
console.log(fruits); // ผลลัพธ์: (4) ['เงาะ', 'มังคุด', 'ทุเรียน', 'มะม่วง']

console.log(fruits.slice(0, 2)); // ผลลัพธ์: (2) ['เงาะ', 'มังคุด']
console.log(fruits.slice(1, 4)); // ผลลัพธ์: (3) ['มังคุด', 'ทุเรียน', 'มะม่วง']

// Step 4: เรียงลำดับราคาด้วย sort() แบบไม่ใส่เงื่อนไข
let prices = [250, 45, 1200, 80, 300];
let sortDefault = prices.sort();
console.log(sortDefault); // ผลลัพธ์: (5) [1200, 250, 300, 45, 80]

// Step 5: เรียงลำดับตัวเลขด้วย compare function
let sortPricesAsc = prices.sort((a, b) => a - b);
console.log(sortPricesAsc); // ผลลัพธ์: (5) [45, 80, 250, 300, 1200]

let sortPricesDesc = prices.sort((a, b) => b - a);
console.log(sortPricesDesc); // ผลลัพธ์: (5) [1200, 300, 250, 80, 45]