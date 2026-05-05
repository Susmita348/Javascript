let boxes=document.querySelectorAll(".box")
let reset=document.querySelector("#resetbtn")
let resetnew=document.querySelector("#newbtn")
let msg=document.querySelector(".msg")
let para=document.querySelector("#msg2")
let turn0 =true;
let winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[2,5,8],[1,4,7],[0,4,8],[2,4,6]]

let resetGame=()=>{
    turn0=true
    enablebutton();
    msg.classList.add("hide")

}
boxes.forEach((box)=>{
        box.addEventListener("click",()=>{
            
    console.log("box was clicked")
    if(turn0===true){
        box.innerText="O"
        turn0=false;
    } else{
        
        box.innerText="X"
        turn0=true
    }
     box.disabled=true
     checkWinner();
        })

});
const disablebutton=()=>{
    for(let box of boxes){
        box.disabled=true
    }
}
    const enablebutton=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=""
    }
}
 let showWinner=(winner)=>{
    msg2.innerText=`Congratulations!! \nWinner is ${winner}`
    msg.classList.remove("hide")
    disablebutton();
}  
let checkWinner=()=>{
    for(let pattern of winPatterns){
  
         let pos1val= boxes[pattern[0]].innerText;
         let pos2val= boxes[pattern[1]].innerText;
         let pos3val=  boxes[pattern[2]].innerText;
  
         if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val===pos3val){
                console.log("Winner",pos1val)
            
                showWinner(pos1val);
            }
         }
    }
        
}
   newbtn.addEventListener("click",resetGame)
    resetbtn.addEventListener("click",resetGame);

