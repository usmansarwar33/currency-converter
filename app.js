// const BASE_URL =
//   "https://api.frankfurter.app/latest";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");
// const msg=document.querySelector(".msg");



// for(let select of dropdowns){
//     for(currCode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currCode;
//         newOption.value=currCode;
//         if(select.name === "from" && currCode === "USD"){
//             newOption.selected="selected";
//         }else if(select.name === "to" && currCode === "PKR"){
//             newOption.selected="selected";

//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);

//     });
// }

// const updateExchangeRate = async() => {
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log("Amount value =",amtVal);
//     if(amtVal === "" || amtVal < 1){
//         amtVal=1;
//         amount.value="1";
//     }
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//     let response=await fetch(URL); //yaha await use krny k liye oper function ko async bnana pry ga
//     let data=await response.json();
//     let rate=data[toCurr.value.toLowerCase()];
//     console.log(rate);

//     let finalAmount = amount * rate;
//     msg.innerTextr=`${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
// }

// const updateFlag = (element)=>{
//     let currCode=element.value;
//     // console.log(currCode);
//     let countryCode=countryList[currCode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element .parentElement.querySelector("img");
//     img.src=newSrc;
// }


// // button click event

// btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     // console.log("button was clicked.")
//     updateExchangeRate();
// });

// window.addEventListener("load",()=>{
//     updateExchangeRate();
// });




















const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "PKR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = parseFloat(amount.value);
    
    // if (isNaN(amtVal) {
    //     msg.innerText = "Please enter a valid number";
    //     return;
    // }

    if (amtVal < 0) {
        msg.innerText = "Amount must be positive";
        return;
    }

    if (fromCurr.value === toCurr.value) {
        msg.innerText = `${amtVal} ${fromCurr.value} = ${amtVal} ${toCurr.value}`;
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/${fromCurr.value}`);
        if (!response.ok) throw new Error("API request failed");
        
        const data = await response.json();
        
        if (!data.rates || !data.rates[toCurr.value]) {
            throw new Error("Currency not supported");
        }

        const rate = data.rates[toCurr.value];
        const finalAmount = (amtVal * rate).toFixed(2);
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch (error) {
        console.error("Error:", error);
        msg.innerText = "Couldn't get live rates. Using approximate values...";
        
        // Fallback hardcoded rates (update these periodically)
        const fallbackRates = {
            "USD_PKR": 278.50,
            "EUR_PKR": 295.25,
            "GBP_PKR": 348.90
            // Add more fallback rates as needed
        };
        
        const fallbackKey = `${fromCurr.value}_${toCurr.value}`;
        if (fallbackRates[fallbackKey]) {
            const finalAmount = (amtVal * fallbackRates[fallbackKey]).toFixed(2);
            msg.innerText = `${amtVal} ${fromCurr.value} ≈ ${finalAmount} ${toCurr.value} (approximate)`;
        } else {
            msg.innerText = "Service unavailable for this currency pair";
        }
    }
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    
    // Using flag CDN with multiple fallback options
    const flagApiOptions = [
        `https://flagcdn.com/64x48/${countryCode.toLowerCase()}.png`,  // Best option
        `https://raw.githubusercontent.com/hjnilsson/country-flags/master/png250px/${countryCode.toLowerCase()}.png`,
        `https://www.worldometers.info/img/flags/${countryCode.toLowerCase()}-flag.gif`
    ];
    
    let img = element.parentElement.querySelector("img");
    img.alt = `${currCode} flag`;
    
    // Try each API until one works
    const tryNextFlag = (index = 0) => {
        if (index >= flagApiOptions.length) {
            img.style.display = "none"; // Hide if no flags load
            return;
        }
        
        img.src = flagApiOptions[index];
        img.onerror = () => tryNextFlag(index + 1);
    };
    
    tryNextFlag();
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
    // Initialize flags for both dropdowns
    updateFlag(fromCurr);
    updateFlag(toCurr);
});



































// Apna Clg Code

// const BASE_URL =
//   "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");
// const btn = document.querySelector("form button");
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg = document.querySelector(".msg");

// for (let select of dropdowns) {
//   for (currCode in countryList) {
//     let newOption = document.createElement("option");
//     newOption.innerText = currCode;
//     newOption.value = currCode;
//     if (select.name === "from" && currCode === "USD") {
//       newOption.selected = "selected";
//     } else if (select.name === "to" && currCode === "INR") {
//       newOption.selected = "selected";
//     }
//     select.append(newOption);
//   }

//   select.addEventListener("change", (evt) => {
//     updateFlag(evt.target);
//   });
// }

// const updateExchangeRate = async () => {
//   let amount = document.querySelector(".amount input");
//   let amtVal = amount.value;
//   if (amtVal === "" || amtVal < 1) {
//     amtVal = 1;
//     amount.value = "1";
//   }
//   const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//   let response = await fetch(URL);
//   let data = await response.json();
//   let rate = data[toCurr.value.toLowerCase()];

//   let finalAmount = amtVal * rate;
//   msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
// };

// const updateFlag = (element) => {
//   let currCode = element.value;
//   let countryCode = countryList[currCode];
//   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//   let img = element.parentElement.querySelector("img");
//   img.src = newSrc;
// };

// btn.addEventListener("click", (evt) => {
//   evt.preventDefault();
//   updateExchangeRate();
// });

// window.addEventListener("load", () => {
//   updateExchangeRate();
// });