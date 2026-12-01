// Offline synthetic fixture only. Run: node tests/order-fixture.cjs
const assert = require('node:assert/strict');
function order(){return {price:399,paid:false,events:new Set(),refund:false};}
function payment(o,e){if(!e.verified||e.amount!==o.price||o.refund||o.paid||o.events.has(e.id))return false;o.events.add(e.id);o.paid=true;return true;}
function canProduce(o){return o.paid&&!o.refund;}
function canDownload(o,owner,requester,expires,now){return canProduce(o)&&owner===requester&&now<expires;}
const o=order();
assert.equal(canProduce(o),false);
assert.equal(payment(o,{id:'fake',verified:false,amount:399}),false);
assert.equal(payment(o,{id:'wrong',verified:true,amount:398}),false);
assert.equal(payment(o,{id:'synthetic',verified:true,amount:399}),true);
assert.equal(payment(o,{id:'synthetic',verified:true,amount:399}),false);
assert.equal(payment(o,{id:'another',verified:true,amount:399}),false);
assert.equal(canDownload(o,'A','B',100,99),false);
assert.equal(canDownload(o,'A','A',100,100),false);
assert.equal(canDownload(o,'A','A',100,99),true);
o.refund=true;
assert.equal(canProduce(o),false);
assert.equal(canDownload(o,'A','A',100,99),false);
console.log('11 synthetic assertions passed');
