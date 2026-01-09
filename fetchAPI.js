let url="https://2024-03-06.currency-api.pages.dev/v1/currencies/usd.json"
let promise=fetch(url);
console.log(promise)

let getCurrency=async()=>{
    console.log("getting data.....")
    let response=await fetch(url);
    let data=await response.json();
    console.log(response);
    console.log(data)
  
}
console.log(getCurrency())
console.log("first it will get executed")