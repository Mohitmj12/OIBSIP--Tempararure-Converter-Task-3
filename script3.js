const tempInput = document.getElementById('tempInput');
const unitSelect = document.getElementById('unitSelect');
const convertBtn = document.getElementById('convertBtn');
const errorBox = document.getElementById('errorBox');
const resultBox = document.getElementById('resultBox');

function cToF(c){ return (c * 9/5) + 32; }
function cToK(c){ return c + 273.15; }
function fToC(f){ return (f - 32) * 5/9; }
function fToK(f){ return (f - 32) * 5/9 + 273.15; }
function kToC(k){ return k - 273.15; }
function kToF(k){ return (k - 273.15) * 9/5 + 32; }

function showError(msg){
    errorBox.textContent = msg;
    errorBox.style.display = 'block';
    resultBox.style.display = 'none';
}

function hideError(){
    errorBox.style.display = 'none';
}

function convertTemp(){
    const value = parseFloat(tempInput.value);
    const unit = unitSelect.value;

    if(isNaN(value)){
        showError('Please enter a valid number');
        return;
    }

    if((unit==='k' && value<0) || 
       (unit==='c' && value<-273.15) || 
       (unit==='f' && value<-459.67)){
        showError('Temperature below absolute zero is not allowed');
        return;
    }

    hideError();

    let c,f,k;
    if(unit==='c'){ c=value; f=cToF(c); k=cToK(c); }
    else if(unit==='f'){ f=value; c=fToC(f); k=fToK(f); }
    else if(unit==='k'){ k=value; c=kToC(k); f=kToF(k); }

    resultBox.textContent = `${value} ${unit.toUpperCase()} = ${c.toFixed(2)} °C = ${f.toFixed(2)} °F = ${k.toFixed(2)} K`;
    resultBox.style.display = 'block';
}

convertBtn.addEventListener('click', convertTemp);
tempInput.addEventListener('keypress', e => { if(e.key==='Enter') convertTemp(); });
