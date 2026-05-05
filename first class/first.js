/*let score=prompt("enter the number");
if((score>80)&&(score<=100)){
    console.log("obtained grade is A")

}
else if((score>70)&&(score<=89)){
    console.log("grade b")
}
else if((score>60)&&(score<=79)){
    console.log("grade c")
}
else if((score>50)&&(score<=69)){
    console.log("grade D")
}
else if((score>0)&&(score<=49)){
    console.log("fail")
}

*/
// calculatoing the sum of first n numbers
/*let n=prompt(console.log("enter number"));
let sum=0;
for(i=1;i<=n;i++){
sum+=i;
}
console.log(sum) */

//let str="susmita";
//for(let i of str){
   // console.log(i)
//}
/* let i;

    for(i=0;i<=100;i++){
        if(i%2===0){
        console.log(i)
    }
}*/
/*
let gameNumber = 66;
let a = Number(prompt("Guess the number:"));

while (a !== gameNumber) {
  a = Number(prompt("Wrong number. Try again:"));
}

console.log("Congratulations, you won!");
*/
/* et str="divas"
console.log(str[0]) */

//let specialString=`this is a tmeplate literal`;
//console.log(typeof specialString);
 /*let obj = {
    item : "pen",
    price:10,


 };
  console.log("the item name is ",obj.item,"the price is ",obj.price);*/
  /* let str="hey1234456";
  console.log(str.slice(1,5)); */
/*str1 = "hello";
str2= "i am susmita";
console.log(str1.concat(str2));*/
/*let str= "hello"
console.log(str.replace("h","y"));
console.log(str.charAt(3)); */

/* str=prompt("enterr the name")
console.log("Name=",str.trim())
str2=str.length;
str3="@"+str;
username=str3.concat(str2);
console.log("username=",username) */
/* let arr = [11,12,13,14,15];
console.log(arr);
console.log(arr.length);
console.log(typeof arr);
console.log(arr[0]); */

/*
let heroes=["hariram","parkash","spiderman","shiva"]
for(let hero of heroes){

    console.log(hero.toUpperCase())
} */

/*let marks = [85,97,44,37,76,60]
let sum=0;
for(let num of marks){
    sum=sum+num;
}
let avg=sum/marks.length;
console.log(avg) */
/*
let prices=[250,645,300,900,50]
let offer=0;
let newPrice=0;
for(let item of prices){
offer=0.1*item;
newPrice= item-offer;
console.log(newPrice)
}
*/
/*
let foodItems=["potato","appple","litchi"]
console.log(foodItems)
//foodItems.push("chips","momo")
let deleteditem=foodItems.pop()
console.log(foodItems)

console.log(deleteditem)
*/
/*
let foodItems=["potato","appple","litchi"]
console.log(foodItems.toString()) 
*/
/*
let foodItems=["potato","appple","litchi"]
let junk=["momo","noodles","biscuits"]
console.log(foodItems.concat(junk)) */

/* let foodItems=["potato","appple","litchi"]
foodItems.unshift("juice")
console.log(foodItems) */
/*let foodItems=["potato","appple","litchi"]
foodItems.pop();
foodItems.shift();
console.log(foodItems)
*/
/*
let foodItems=["potato","appple","litchi","cat","mat"]
//console.log(foodItems.slice(1,3))
//console.log(foodItems.splice(3,1))
*/
//let company=["polo","oloo","rolo","uber","goggle"]
//ompany.shift()
//company.splice(2,1,"gola")
/* company.push("amazon")
console.log(company) */
/*
function myfun(){
    console.log("heyy")
}
myfun();
myfun();
*/
/*
function myfun(msg){
    console.log(msg)
}
myfun("hello i am misss") */

/*
function myfun(msg,n){
    console.log(msg+n)
}
myfun("hello i am misss","hello") */

/*
function  myfun(x,y){
    console.log("the sum is",x+y)

}
myfun(3,4) */


//counting vowel from the string
/* function myfun(val){
    let count=0;
 for(let char of val){
    if(char === "a"|| char ==="e" || char === "i"||char==="o"|| char ==="u"){
        count++;
    }

    console.log(count)
 }
}
 */

/*

const myfun=(str)=>{
    let count=0;
 for(let char of str){
    if(char === "a"|| char ==="e" || char === "i"||char==="o"|| char ==="u"){
        count++;
    }

    console.log(count)
 }
}
*/
/*
function myfun(){
    console.log("hello")
}
function sum(myfun){
    return myfun;
}
*/
/*

let arr = [1,2,3,4,5,];
arr.forEach(function printVal (val){
console.log(val)
});

*/
/*
let arr = [1,2,3,4,5,]
arr.forEach((val,idx,arr)  =>   {
console.log(val,idx,arr)
});
*/
/*
let arr=[2,3,4,5,6]
arr.forEach(function myfun(val){
    console.log(val*val)

});
*/

//map method
/*
let arr=["appo","bat","cat","rat"]
let newArr= arr.map((val)=>{
return val
});
console.log(newArr)

*/

// filter method


/*
let arr=[2,3,4,5,6,7,8,9]
let newArr=arr.filter((val)=>{
return val%2==0;
});
console.log(newArr)
*/

// reduce method
/*
let arr=[2,3,4,5,6,7]
let output = arr.reduce((res,curr) =>{
return res+curr;
});
console.log(output)
*/


/*
let marks=[22,32,56,99,98,87,89,96,95,92,91]
let output=marks.filter((val)=>{

   return  val>90;
});
console.log(output);
*/

let n=prompt("enter numbers");
let arr=[];
for(let i = 1;i <= n;i++){
    arr[i-1]=i;
}
console.log(arr)

output=arr.reduce((prev,val)=>{
return prev+val 
});
console.log(output)

output2=arr.reduce((prev,val)=>{
return prev*val 
});
console.log(output2)
