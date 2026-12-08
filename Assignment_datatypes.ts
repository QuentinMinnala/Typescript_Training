
console.log("Assignment 1: Employee Information");
let employeeName:string = "Quentin Thomas";
let employeeID: number = 255418;
let salary: number = 75000;
let department: string = "QA Lead";
let isCurrentlyWorking: boolean = true;

console.log("Employee Name:", employeeName);
console.log("Employee ID:", employeeID);
console.log("Salary:", salary);
console.log("Department:", department);
console.log("Is Currently Working:", isCurrentlyWorking);
console.log("--------------------------------------------------");

console.log("Assignment 2. Product Details");
let productName: string = "Laptop";
let productID: number = 307;
let price: number = 500.60;
let isAvailable:boolean=true;

console.log("Product Name:", productName);
console.log("Product ID:" +productID);
console.log(`Product Price: ${price}`);
console.log("Product in stock:", isAvailable);
console.log("--------------------------------------------------");

console.log("Assignment 3. Student Marks");
let Physics: number = 85;
let Chemistry: number = 92;
let Biology: number = 78;
let Mathematics: number = 96;
let English: number = 88;

let totalMarks: number = Physics + Chemistry + Biology + Mathematics + English;
let percentage: number = (totalMarks / 500) * 100;

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", (totalMarks / 5));
console.log("Percentage:", percentage);
console.log("--------------------------------------------------");


console.log("Assignment 4. Company Information");
let CompanyName: string = "Baskin-Robbins";
let NumberOfEmployees: number = 150;
let  Revenue: number = 2500000;
let IsHiring: boolean = true;

console.log(`Company Name: ${CompanyName}`);
console.log(`Number of Employees: ${NumberOfEmployees}`);
console.log(`Revenue: ${Revenue}`);
console.log(`Is Hiring: ${IsHiring}`);
console.log("--------------------------------------------------");


console.log("Assignment 5.Calculate Based on Input Type");
let input: unknown;
input = 'enchante';
if (typeof input === "number") {
    console.log(input * 10);
}
else if (typeof input === "string") {
    console.log(input.toUpperCase());
}
console.log("--------------------------------------------------");

console.log("Assignment 6.Data Type Identifier");
function identifyData(data: unknown): string
{
   console.log("Data provided:",data);
   return (typeof data);
   
}
console.log(`Datatype is =>`,identifyData("Goodluck"));
console.log(`Datatype is =>`,identifyData(394));
console.log(`Datatype is =>`,identifyData(false));
console.log(`Datatype is =>`,identifyData([11,22,33,44]));
console.log(`Datatype is =>`,identifyData(null));

console.log(`Datatype is =>`,identifyData(334345n))
console.log("--------------------------------------------------");


