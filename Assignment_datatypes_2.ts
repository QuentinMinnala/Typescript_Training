console.log("Assignment 7.Check Adult");
function checkAge(age:number):string
{
        console.log("AGe is:",age);

    if(age>=18)
    {
        return "Adult";
    }  
    else 
    return "Minor";
}
console.log(`checked age =>`,checkAge(16));
console.log("--------------------------------------------------");


console.log("Assignment 8.Create a function checkEvenOdd");
function checkEvenOdd(num:number):string
{
        console.log("input number is:",num);

    if(num%2==0)
    {
        return "Even";
    }  
    else 
    return "Odd";
}
console.log(`Even or odd=>`,checkEvenOdd(734));
console.log("--------------------------------------------------");

console.log("Assignment 9.Employee Bonus");
function calculateBonus(salary:number):number
{
    console.log("EMployee salary:"+salary);
    return salary * 10 / 100;
}
console.log("Bonus:"+calculateBonus(75000));
console.log("--------------------------------------------------");


console.log("Assignment 10.Browser Names");
let browser:string[]=['Chrome', 'Firefox','Safari','Edge'];
console.log("browser name:",browser);
browser.push("Opera");
browser.splice(2,1);
const isChromeAvailable=browser.includes("Chrome")? 'yes':'No';
console.log("Is Chrome available:",isChromeAvailable);
console.log("browser name:",browser);
console.log("--------------------------------------------------");

console.log("Assignment 11.Employee IDs");
//type EmployeeID = number | string;
let employeeIds: Array<number|string> = [101, "EMP102", 103, "EMP104"];
employeeIds.push(105);
employeeIds.push("EMP106");
console.log(employeeIds);
employeeIds.push(true); //boolean not assigned to EmployeeID type, will cause a TypeScript error. but output included true
console.log(employeeIds);
console.log("--------------------------------------------------");

console.log("Assignment  12 : Mixed User Input");
type userInput = number | string | boolean;
let values: userInput[] = ["Kiran", true, "QA", 101];
values.forEach((item) =>
     {
  console.log(`Value: ${item} | Type: ${typeof item}`);
});
