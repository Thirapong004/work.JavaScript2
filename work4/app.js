// Step 2: สร้าง Function แบบ Function Declaration
function calculateTotal(price) {
  console.log(`Total price: ${price} THB`);
}

calculateTotal(500); // ผลลัพธ์: Total price: 500 THB

// Step 3: สร้าง Function แบบ Function Expression
const applyDiscount = function (discount) {
  console.log(`You saved: ${discount} THB`);
};

applyDiscount(50); // ผลลัพธ์: You saved: 50 THB