
let BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"
const btn=document.querySelector(".btn")
const input=document.querySelector(".amount")
const fromCurr=document.querySelector(".from select")
const toCurr=document.querySelector(".to select")
const msg=document.querySelector(".msg")
const dropdowns=document.querySelectorAll(".dropdown select")
for(let select of dropdowns){
    for(curCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=curCode;
        newOption.value=curCode;
        if(select.name==="from"&&curCode==="USD"){
            newOption.selected="selected";
        }
      else if(select.name==="to"&&curCode==="INR"){
            newOption.selected="selected"
        }
        select.append(newOption)
    }
    select.addEventListener("change",(element)=>{
        changeFlag(element.target)
    
    
    })
}



const changeFlag=(element)=>{
    let curCode=element.value;
    let countryCode=countryList[curCode];
    console.log(countryCode)
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;

}
 
btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input")
    let amntVal=amount.value;
    if(amntVal===" "||amntVal<1){
        amntVal=1;
        amount.value="1"
    }

const URL=`${BASE_URL}/${toCurr.value.toLowerCase()}.json`
;
let response=await fetch(URL)
console.log(response)
let data= await response.json();
console.log(data)
let rate =data[toCurr.value.toLowerCase()][fromCurr.value.toLowerCase()]
console.log(rate)
let finalAmount=amntVal*rate;
console.log(finalAmount)
msg.innerText=`${amntVal}${fromCurr.value} is =${finalAmount}${toCurr.value} `
})