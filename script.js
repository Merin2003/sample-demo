/*console.log("Hello World")
console.warn("This is a warning")
console.error("This is an error")
alert("Good morning")
document.write("Welcome to Javascript")*/
// ctrl+/ - comments*/
// cannot redeclare 
const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName
myName = "abc"
let profession = "student"
console.log(profession)

var myName
myName = "def"
console.log(myName)
// let cannot be redeclared
console.log(25/4)
console.log(5%2)

console.log(2**5) //exponent
let a=3
a+=2
console.log(a)


let b=5
b*=10
console.log(b)

let flag1=true
let flag2=false  //logical,boolean
console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag1)

console.log(flag1 == flag2)

let c=10
let d="10" 
console.log(c == d)  //value comparison

console.log(c === d)  //value and type comparison
console.log(c >= d)
console.log((flag1 != flag2) || (2==3))

let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater then  ${y}`)
}
else if (x<y)
{
    console.log(`${x} is less then  ${y}`)

}
else console.log(`${x} equal to  ${y}`)

let time = new Date().getHours()
console.log(time);
if(time<12)
    console.log("good morning")
else if(time<16 && time>12)
     console.log("afternoon")
else  
    console.log("good evening")


let sum=0

for(let i=0;i<=10;i++)
{
    if(i%2 == 0)
    sum+=i;
}
console.log(sum)

//objects
let student = {
    name:"abc",
    age:22,
    hobby:"singing"
}
console.log(student)
console.log(student.name)

//arrays
let seasons = ['winter','summer','rainy','autumn']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[0])
for(i=0;i<seasons.length;i++) //undefined- data type
    console.log(seasons[i])

//functions
function evenSum(n)
{
    let sum=0

for(let i=0;i<=n;i++)
{
    if(i%2 == 0)
    sum+=i;
}
//console.log(sum)
return sum
}
const output = evenSum(20) //handling the return
console.log(output)

function voteEligible(age)
{
    if(age>=18)
        return "eligible"
    else 
        return "not eligible"
}
 voteEligible(22)
console.log( voteEligible(22))

//array of objects
const employees=[
{name:"abc",age:22},{name:"ann",age:21},{name:"john",age:25}
]
//forEach
employees.forEach(display)

function display(val)
{
 console.log(val.name)
}

let numbers=[10,20,30,40,50]
numbers.forEach(disp)

function disp(val)
{
    console.log(val+5)
}

//arrow function+s
/*function add(a,b)
{
    return a+b
}*/
const add=(a,b)=> a+b
console.log(add(5,10))

//arrow for evenSum

/*function evenSum(n)
{
    let sum=0

for(let i=0;i<=n;i++)
{
    if(i%2 == 0)
    sum+=i;
}
//console.log(sum)
return sum
}*/
const evenSum1=(n)=>
{
    let sum=0

for(let i=0;i<=n;i++)
{
    if(i%2 == 0)
    sum+=i;
}
    return sum
}
console.log(evenSum1(10))

//arrow function for employee display

const display2=(val)=>
{
 console.log(val.name)
}
employees.forEach(display2)

 document.getElementById("demo").innerHTML="Hello World";
 var p=document.getElementsByTagName("p");
 const k  =document.getElementsByClassName("text");
 document.getElementById("demo").innerHTML=`the first parargraph(index 0)with class ="text" is:`+k[0].innerHTML;


 const output3=document.querySelector("#output3")
 output3.textContent ="hello rit"

function displayDate() {
    document.getElementById("demo").innerHTML = Date();
}
