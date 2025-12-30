let calculation = localStorage.getItem('calculation') || '';
displayCalculation();


function updateCalculation(value)
{
    calculation += value;
    displayCalculation();
    localStorage.setItem('calculation',calculation);
}

function displayCalculation()
{
    document.querySelector('.Answer-Screen').innerHTML = calculation;
    
}

function appendNumber(num)
{
    if(display.innerHTML.length < 12)
    {
        display.innerHTML += num;
    }
}