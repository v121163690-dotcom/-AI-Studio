// Offline prototype only. No real customer data, network, or payment.
export function authorize(record, digest, now, action) {
  if (!record || typeof digest !== "string" || !/^[a-f0-9]{64}$/.test(digest)) return false;
  if (!Number.isFinite(now) || !Number.isFinite(record.expiresAt) || now >= record.expiresAt || record.deleted !== false) return false;
  if (action !== "download" || record.status !== "ready") return false;
  if (typeof record.digest !== "string" || !/^[a-f0-9]{64}$/.test(record.digest)) return false;
  let diff=0; for(let i=0;i<64;i++) diff |= digest.charCodeAt(i)^record.digest.charCodeAt(i);
  return diff===0;
}
export function selfTest() {
 const d="a".repeat(64), x={digest:d,expiresAt:200,deleted:false,status:"ready"};
 const cases=[
 ["valid",x,d,100,"download",true],
 ["wrong token",x,"b".repeat(64),100,"download",false],
 ["expired",x,d,200,"download",false],
 ["deleted",{...x,deleted:true},d,100,"download",false],
 ["pending",{...x,status:"pending"},d,100,"download",false],
 ["wrong action",x,d,100,"upload",false],
 ["missing record",null,d,100,"download",false],
 ["invalid time",x,d,NaN,"download",false],
 ["malformed token",x,"a",100,"download",false],
 ["missing expiry",{...x,expiresAt:undefined},d,100,"download",false]];
 return cases.map(([name,r,t,n,a,expected])=>({name,expected,actual:authorize(r,t,n,a)}));
}
