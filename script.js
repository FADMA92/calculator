//Variables
let calc = {
    firstElement: "",
    operator: "",
    secondElement: "",
    result: ""
};



//Operations
const add = function(num1,num2) {
	return num1+num2;
};

const subtract = function(num1,num2) {
	return num1-num2;
};

const multiply = function (num1, num2){
    return num1*num2;
}

const divide = function (num1,num2){
    if(num2 === 0){
        return "NaN";
    }
    return num1/num2;
}

function operate(calc){
    let result = 0;
    switch(calc.operator){
        case "+":
            result = add(Number(calc.firstElement),Number(calc.secondElement));
            break;
        
        case "-":
            
            result = subtract(Number(calc.firstElement),Number(calc.secondElement));
            break;

        case "×":
            result = multiply(Number(calc.firstElement),Number(calc.secondElement));
            break;
        
        case "/":
            
            result = divide(Number(calc.firstElement),Number(calc.secondElement));
            if(result !== "NaN"){
                result = result.toFixed(5);
            }
            break;
    }
    return result;
}

//Events
let isWhite = true;
document.addEventListener('click',(event) => {
    let screenContainer = document.querySelector(`.screen`);
    let element = event.target.textContent;
    let buttonContainer = document.querySelector(`.button[data-key="${element}"]`);
    buttonContainer.setAttribute("style","border: 2px solid #A52A2A");
    setTimeout(() => {
    buttonContainer.removeAttribute("style");
    }, 150);
    switch(element){
        case "☼":
            if(isWhite === true){
                screenContainer.setAttribute("style","background-color: #cbe089");
                isWhite=false;
            }
            else{
                screenContainer.setAttribute("style","background-color: #FFFFFF");
                isWhite=true;
            }
            break;
        case "CE":
            calc.firstElement = "";
            calc.secondElement = "";
            calc.operator = "";
            calc.result = "";
            screenContainer.textContent = "";
            break;
        case "=":
            let result = 0;
            result = operate(calc);
            screenContainer.textContent = result;
            calc.firstElement = result;
            calc.operator = "";
            calc.secondElement = "";
            break;
        default:

            if (calc.firstElement !== "" && calc.operator !== "" && calc.secondElement !== "" &&
                (element === "+" || element === "-" || element === "×" || element === "/")) {
                return; 
            }

            if((element !== "+" && element !== "-" && element !== "×" && element !== "/") && calc.secondElement === "" && calc.operator === ""){
                calc.firstElement += element;
                screenContainer.textContent = calc.firstElement;
            }
            if((element === "+" || element === "-" || element === "×" || element === "/") && calc.firstElement !== ""){
                calc.operator = element;
                screenContainer.textContent = calc.firstElement + calc.operator;
            }
            if((element !== "+" && element !== "-" && element !== "×" && element !== "/") && calc.firstElement !== "" && calc.operator !== ""){
                calc.secondElement += element;
                screenContainer.textContent = calc.firstElement + calc.operator + calc.secondElement;
            }
            break;
    }
})


