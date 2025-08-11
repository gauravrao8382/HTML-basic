let stone=document.querySelector("#stone")
let scissor=document.querySelector("#scissor")
let paper=document.querySelector("#paper")
let winner=document.querySelector(".winner")
stone.addEventListener(("click"),()=>{
   checkWinner("stone");
})
scissor.addEventListener(("click"),()=>{
    checkWinner("scissor");
})
paper.addEventListener(("click"),()=>{
    checkWinner("paper");
})
const checkWinner = (input) =>{
    let cmpClick=Math.random();
    let cmpans=""
    if(cmpClick<=0.33){
        cmpans="stone"
    }
    else if(cmpClick>0.33 && cmpClick<=0.66){
        cmpans="scissor"
    }
    else{
        cmpans="paper"
    }
    if((input==="stone" && cmpans==="scissor")||(input==="paper" && cmpans==="stone")||(input==="scissor" && cmpans==="paper")){
        console.log("winner")
        winner.innerText="You are Winner"
        
    }
    else if((input==="stone" && cmpans==="stone")||(input==="paper"&&cmpans==="paper")||(input==="scissor"&&cmpans==="scissor")){
        console.log("draw")
         winner.innerText="It was draw"
    }
    else{
        console.log("looser")
         winner.innerText="Computer is Winner"
    }
}
