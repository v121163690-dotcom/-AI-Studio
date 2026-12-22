// Offline estimates only; no payment requests or customer data.
function estimate(price, method, minutes, generation=60, labor=5) {
 if(!Number.isSafeInteger(price)||price<31||price>6000||![minutes,generation,labor].every(x=>Number.isFinite(x)&&x>=0)) throw Error("invalid input");
 const fees={card:Math.max(5,price*.0275)*1.05+1,atm:Math.max(15,price*.01)*1.05,code:31*1.05};
 if(!Object.hasOwn(fees,method)) throw Error("invalid method");
 const fee=Math.ceil(fees[method]); // conservative per-order reserve, not provider settlement rounding
 return {fee, contribution:price-fee-generation-minutes*labor};
}

const cases=[["card",25,10,104],["atm",25,16,98],["code",25,33,81],["card",30,10,79]];
for(const [m,t,f,c] of cases){const a=estimate(299,m,t);if(a.fee!==f||a.contribution!==c)throw Error("test failed");console.log(m,t,a);}
