const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
let isFinished = false;

const appendToDisplay = (input) => {
    if(isFinished && !isNaN(input)){
        display.value = input;
        isFinished = false;
        return;
    }
    else if(isFinished && isNaN(input)){
        isFinished = false;
    }
    display.value += input;
}

const clearDisplay = () => {
    display.value = "";
    isFinished = false;
}

const backspace = () =>{
    display.value = display.value.slice(0, -1);
}

const calculate = () => {
    if(display.value === "") return;

    try{
        const expression = display.value;
        const result = eval(expression);

        const historyEntry = document.createElement("div");
        historyEntry.textContent = `${expression} = ${result}`;
        historyList.prepend(historyEntry);

        display.value = result;
        isFinished = true;
    }catch(error){
        display.value = "Error";
        isFinished = true;
    }
}

const procent = () =>{
    display.value *= 0.01;
}