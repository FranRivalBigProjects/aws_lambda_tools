function calc(){
let requests=parseFloat(document.getElementById('a').value)||0;
let time=parseFloat(document.getElementById('b').value)||0;
let memory=parseFloat(document.getElementById('c').value)||0;

// simplified cost formula
let cost = (requests * time * memory) / 100000000;

let level = cost < 1 ? "Low cost ✅" :
            cost < 10 ? "Moderate cost ⚖️" :
            "High cost ⚠️";

let insights = "";
if(time > 1000) insights += "High execution time. Optimize function.<br>";
if(memory > 1024) insights += "High memory usage. Optimize memory.<br>";
if(requests > 1000000) insights += "High volume. Consider cost optimization.<br>";

document.getElementById('result').innerHTML =
"Estimated Cost: $" + cost.toFixed(4) + "<br><br>" +
level + "<br><br>" + insights;
}
