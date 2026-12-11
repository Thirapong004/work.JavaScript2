// Step 1: สร้าง Array เริ่มต้น (ลบ 50 ออกให้เหลือ 4 ตัวตามโจทย์)
const numbers = [10, 20, 30, 40];

// Step 2: เพิ่มและลบข้อมูลที่ท้าย Array
numbers.push(100);
console.log(numbers); // ผลลัพธ์: (5) [10, 20, 30, 40, 100]

numbers.pop(); // ไม่ต้องใส่ 100 ในวงเล็บ
console.log(numbers); // ผลลัพธ์: (4) [10, 20, 30, 40]

// Step 3: เพิ่มและลบข้อมูลที่หัว Array
numbers.shift(); // ลบสมาชิกตัวแรก (10) ออก
console.log(numbers); // ผลลัพธ์: (3) [20, 30, 40]

numbers.unshift(500); // เพิ่ม 500 เข้าไปเป็นตัวแรก
console.log(numbers); // ผลลัพธ์: (4) [500, 20, 30, 40]

// Step 4: รวม Array สองชุดด้วย concat()
const firstNumbers = [10, 20, 30];
const secondNumbers = [300, 500, 700];
const totalNumbers = firstNumbers.concat(secondNumbers);
console.log(totalNumbers); // ผลลัพธ์: (6) [10, 20, 30, 300, 500, 700]