const test=require('node:test');const assert=require('node:assert/strict');
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
function calc({qty,rate,discount=0,gst=0,interstate=false,type='GST'}){if(qty<=0||rate<0||discount<0||discount>qty*rate)throw Error('invalid');const taxable=round(qty*rate-discount),tax=type==='GST'?round(taxable*gst/100):0;return {taxable,cgst:interstate?0:round(tax/2),sgst:interstate?0:round(tax/2),igst:interstate?tax:0,total:round(taxable+tax)}}
test('same-state GST splits tax into CGST and SGST',()=>assert.deepEqual(calc({qty:2,rate:100,discount:10,gst:18}),{taxable:190,cgst:17.1,sgst:17.1,igst:0,total:224.2}));
test('interstate GST applies IGST only',()=>assert.deepEqual(calc({qty:1,rate:100,gst:5,interstate:true}),{taxable:100,cgst:0,sgst:0,igst:5,total:105}));
test('non-GST invoice never applies tax',()=>assert.deepEqual(calc({qty:3,rate:50,gst:18,type:'NON_GST'}),{taxable:150,cgst:0,sgst:0,igst:0,total:150}));
test('discount cannot exceed gross line value',()=>assert.throws(()=>calc({qty:1,rate:10,discount:11}))); 
test('rounding uses paise precision',()=>assert.equal(round(10.125),10.13));
