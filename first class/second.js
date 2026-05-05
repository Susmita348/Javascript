
/* let headings =document.getElementById("heading")
console.dir (headings) */
/*
let firstelements=document.querySelector("p"); //for first one
console.dir(firstelements)

let elements=document.querySelectorAll("p");  //for every

*/
//let firstelements=document.querySelectorAll(".heading");
//console.dir(firstelements) 


//let firstelements=document.querySelector("#myid");
//console.dir(firstelements) 

//console.dir(document.body.firstChild)
//console.dir(document.body.lastChild)

//let  div= document.querySelector("div")
//console.dir(div)

/*
let elements = document.querySelector("h2")
console.dir(elements)
 elements.innerText=elements.innerText+"apna college"
*/



/*    imppppppppppppppppppppppppppppp
let divs=document.querySelectorAll(".heading");
let idx=1;
  for( div of divs){
    div.innerText=`new unique id ${idx} `;
    idx++;
}
*/

/*
let div=document.querySelector("div")
console.log(div)

let id = div.getAttribute("id")
console.log(id)

let name=div.getAttribute("name")
console.log(name)
*/

//let para=document.querySelector("p")
//console.log(para.getAttribute("class"))

//let para=document.querySelector("p")
//console.log(para.setAttribute("class","newclass"))


/*
let div=document.querySelector("div")
div.style.backgroundColor="green"

let elements=document.querySelector("p")
elements.style.backgroundColor="maroon";
*/
/*
let newbtn=document.createElement("button")
newbtn.innerText="click me"
console.log(newbtn)

 let divs =document.querySelector("div")
  //  divs.append(newbtn)
   //  divs.prepend(newbtn)
         divs.before(newbtn)
 
 
let newheading = document.createElement("h1");
newheading.innerHTML = "<i>hello</i>";
document.querySelector("body").append(newheading);
*/

/*
 let div = document.querySelector("body");

let btn = document.createElement("button");

btn.innerText = "click me";
btn.style.backgroundColor = "red";
btn.style.color = "white";

document.querySelector("body").prepend(btn);


console.log(btn);


let para=document.querySelector("p")
para.classList.add("newclass")               // multiclass 

*/
//let btn=document.querySelector("button")
//btn.onclick=()=>{
  //  console.log("the button was clicked")
//}
/*
let divs=document.querySelector("div")
divs.onmouseover=()=>{
    console.log("sucess")

}
    */

/*
 let btn=document.querySelector("button")
 btn.addEventListener("click",()=>{
    console.log("button  was clicked ")
 })
    */
   /*
    let btn=document.querySelector("button")
 btn.addEventListener("click",(event)=>{
    console.log("button  was clicked ")
    console.log(event)
 })
    */
   /*
  let btn=document.querySelector("button")
 btn.addEventListener("click",()=>{
    console.log("button  was clicked ")
 })
    */

 /*      #eventlistner     


    let btn=document.querySelector("button")

 btn.addEventListener("click",()=>{
    console.log("button  was clicked ")
 });

 btn.addEventListener("click",()=>{
    console.log("button  was click two ")
 })
 
 btn.addEventListener("click",()=>{
    console.log("button  was click two three ")
 })
 let handlers =()=>{
    console.log("button wassss -handler 4 ")
 }
 
 btn.addEventListener("click",handlers);
   
 btn.removeEventListener("click",handlers) ;

 */

 /*  


 #changing currentymodee

*/
let btn = document.querySelector("button");
let currmode="light"

btn.addEventListener("click", () => {
  let div=document.querySelector("body");
    if(currmode==="light"){

      currmode="dark";
    
      div.style.backgroundColor="black"
    }
    else{
       currmode="light"
         div.style.backgroundColor="white "
    }
    console.log(currmode)
});



