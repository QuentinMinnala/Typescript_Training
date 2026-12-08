
console.log("Assignment 1.Object Literal");
const ObjectLiteral: {name: string,age: string,course: string,isActive: boolean}= {
    name: "Feleen",
    age: "Sylvie",
    course: "Biology",
    isActive: true
};
console.log(`STudent details:ID: ${ObjectLiteral.name}, NAME: ${ObjectLiteral.age}, DEPARTMENT: ${ObjectLiteral.course}, SALARY: ${ObjectLiteral.isActive}`);
ObjectLiteral.course = "English";
console.log(`STudent details:ID: ${ObjectLiteral.name}, NAME: ${ObjectLiteral.age}, DEPARTMENT: ${ObjectLiteral.course}, SALARY: ${ObjectLiteral.isActive}`);

console.log("--------------------------------------------------");

console.log("Assignment 2.Type Alias");
type employee = {
    empId: number;
    empName: string;
    department: string;
    empSalary: number;
}
const emp: employee = {
    empId: 255418,
    empName: "Sylvie",
    department: "QA",
    empSalary: 130000
};
console.log(`Employee details:ID: ${emp.empId}, NAME: ${emp.empName}, DEPARTMENT: ${emp.department}, SALARY: ${emp.empSalary}`);
console.log("--------------------------------------------------");

console.log("Assignment 3.Class and Constructor");
class Car {
    brand: string;
    model: string;
    year: number;
    constructor(brand: string, model: string, year: number) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    getdata(): string
     {
        return `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`;
}
}
const car1:Car = new Car("Toyota", "Camry", 2020);
const car2:Car = new Car("Honda", "Civic", 2021);
console.log(car1.getdata());
console.log(car2.getdata());
console.log("--------------------------------------------------");


console.log("Assignment 4: Readonly Keyword in an Object");
type product = {
    readonly productId: number;
    productName: string;
    price: number;  }
  const prod:product = {
    productId: 301,
    productName: "Lux",
    price: 500
};
  console.log(prod);
  prod.productName = "pears";
    prod.price = 600;
    prod.productId = 302; // This line will cause a TypeScript error because productId is readonly
  console.log(prod);
console.log("--------------------------------------------------");


console.log("Assignment 5: Readonly Keyword in a Class");
class BankAccount {
readonly accountNumber:number;
accountholder:string;
balance:number;

constructor(accountNumber:number,accountholder:string,balance:number)
{
this.accountNumber=accountNumber;
this.accountholder=accountholder;
this.balance=balance;
}
}
let account:BankAccount = new BankAccount(123456789,"John Doe",1000);
console.log(account);
account.accountholder = "Jane Smith";   
account.balance = 2000;
account.accountNumber = 987654321;
console.log(account);

