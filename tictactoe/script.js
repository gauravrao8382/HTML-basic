let boxes=document.querySelectorAll(".box")
let win=document.querySelector("#winner")
let newgame=document.querySelector("#new-btn")
let resetgame=document.querySelector("#reset-btn")
let turn ="false"
const enablebtn=() =>{
    for(let box of boxes){
        box.disabled=false;
    }
}
const disablebtn=() =>{
    for(let box of boxes){
        box.disabled=true;
    }
}
newgame.addEventListener(("click"),()=>{
    boxes.forEach((box)=>{
        box.innerHTML=""
    })
    enablebtn()
    turn="false"
    win.innerText=""
})
resetgame.addEventListener(("click"),()=>{
    boxes.forEach((box)=>{
        box.innerHTML=""
    })
    enablebtn()
    turn="false"
    win.innerText=""
})
const winnerPattern=[[0,1,2],[0,4,8],[0,3,6],[1,4,7],[2,5,8],[3,4,5],[6,7,8],[2,4,6]]
boxes.forEach((box)=>{
 box.addEventListener(("click"),() =>{
    if(turn=="false"){
        box.innerHTML="X"
        turn="true"
    }
    else{
        box.innerHTML="O"
        turn="false"
    }
    box.disabled=true;
    checkWinner();
 })
})

const checkWinner=()=>{
 for(let pattern of winnerPattern){
    let v1=boxes[pattern[0]].innerText;
    let v2=boxes[pattern[1]].innerText;
    let v3=boxes[pattern[2]].innerText;
    if(v1!="" & v2!="" & v3!=""){
        if(v1===v2 & v2===v3){
        win.innerText=`Winner is ${v1}`
        disablebtn()
    }
    }
 }
}
