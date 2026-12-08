
let marks:number=80;
console.log(marks);
console.log(typeof marks);

let isActive:boolean=true;
console.log(isActive);
console.log(typeof isActive);

let userName:string="Admin"
console.log(userName);
console.log(typeof userName);
function info(msg:string)
{
    console.log(msg.toUpperCase());
    console.log(msg);
}

info("Hello hi");
console.log("GOOD LUCK QUENTIN");

//Examples for TYpescript special datatypes 'any'
//Assigning to other typed variable-Allowed in 'any'(e.g., const num: number = anyVal)	
// Blocked in 'unknown'(can only be assigned to unknown or any)

let testValue:any='goodluc';
testValue=100;
testValue='testing';
testValue=true;

console.log(testValue);
console.log(typeof testValue);//boolean
let z:any;
console.log(typeof z); //undefined

let x:any=10;
let y:number=x;
if(typeof x==='number')
{
    console.log(typeof x);
    console.log(x);
    console.log(y);
}

//Example for 'unknown' datatype when datatype is not known at compile time, but can be known at runtime, so we can use 'unknown' datatype to store the value and then check the type of value at runtime and then assign it to another variable of specific type.
let value:unknown='jackpot90#*()';
console.log(value);
console.log(typeof value);

let value1:unknown;
console.log(typeof value1);
value1='snfis';
value1=92833020n;
console.log(value1);
console.log(typeof value1);

//Example for 'union' datatype string|number|boolean;

let postalcode:string|number;
postalcode=234242;
postalcode='sd';
console.log(postalcode);
console.log(typeof postalcode);

//postalcode=true; //error as boolean is not part of union type

console.log("-----Function with return type and parameters-------");

function addition(num1:string,num2:string):string
{
    return num1+num2;
}
console.log(addition("quen","tin"));

//void is return type : function does not return anything
function getAppTitle():string
{
return "Application title";
}

//let title=getAppTitle();
console.log("Title is: "+getAppTitle());

//tuple datatype example, here we cannot add one more value to the tuple as it is fixed length and 
// fixed type of values, so if we try to add one more value to the tuple, it will give error. 
//it will not be used in playwright just interview question, 
// but in real time we can use array of objects instead of tuple as it is more flexible and easy to use.    
let user:[number,string,boolean]=[1,"Quentin",true];
console.log(user);
console.log(typeof user);
//console.log(user[5]); In normal array, result is undefined, but in tuple it will give compilationerror as it is fixed length 
//and fixed type of values.
//But methods like push, pop, shift, unshift can be used in tuple as it is an array, but it will not give compilation error as typescript convert to java script

user.pop();

//promise- when user something MUST wait for some time to get the result, so we can use promise to handle such scenarios,
function myData():Promise<string>
{
    return new Promise((resolve,reject)=>{

        let data =true;
        if(data === true)
        {
            setTimeout(() => {
                resolve("Expected data found!");
            },2000);
        }else{

            setTimeout(() => {
                reject("Exepcted data is not found!")
            }, 2000);
        }
    })
}
//Basic architecture to compile TS file as JS and then run as JS file 
//to run in terminal and compile it as javascript, as tsconfig already present ignore that in command- [tsc Hello.ts --ignoreconfig]
// then javascript file created, then run in terminal [node Hello.js] to see output in terminal