const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd/inr.json";
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
let dropdown=document.querySelectorAll(".dropdown select");
for(let select of dropdown){
    for(CurrCode in countryList){
        console.log(CurrCode);
        let newOption=document.createElement("option");
        newOption.innerText=CurrCode;
        newOption.value=CurrCode;
        if(select.name==="from"&&CurrCode==="USD"){
            newOption.selected="USD";
        }else if(select.name==="to"&&CurrCode==="INR"){
            newOption.selected="INR";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}
updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
}

let btn=document.querySelector("form button")
btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount=document.querySelector("form input");
    let amountValue=amount.value;
    if(amountValue==="" || amountValue<1){
        amountValue=1;
        amount.value="1";
    }
    console.log(fromCurr.value,toCurr.value);
    // const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    let response = await fetch(BASE_URL);
    console.log(response);
     

})
