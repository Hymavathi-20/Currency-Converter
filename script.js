// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
const BASE_URL="https://latest.currency-api.pages.dev/v1/currencies/eur.json"
const dropdowns=document.querySelectorAll(".dropdown select");
let btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");



for(select of dropdowns){
    for(currCode in countryList){
        // console.log(code,countryList[code]);  
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="EUR"){
            newOption.selected="selected";
        }else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag=(element) =>{
    let currCode=element.value;
    // console.log(currCode);
    let countryCode=countryList[currCode];
    let newLink=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newLink;
}

const updateExchangeRate=async()=>{
    let amount=document.querySelector(".amount input");
    let amtval=amount.value;
    if(amtval==="" || amtval<1){
        amtval="1";
        amount.value="1";
    }
    const URL=`${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    console.log(URL);
    let response=await fetch(BASE_URL);
    console.log(response);
    let data=await response.json();
    let rate=data["eur"][toCurr.value.toLowerCase()];
    console.log(toCurr.value.toLowerCase(),rate);
    let finalAmt=amtval * rate;
    msg.innerText=`1 EUR = ${rate} ${toCurr.value}\n Final amout= ${finalAmt}`;
}

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchangeRate();
})

window.addEventListener("load",()=>{
    updateExchangeRate();
})
