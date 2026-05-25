const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operator]");
const equalsButton = document.querySelector("[data-equals]");
const deleteButton = document.querySelector("[data-delete]");
const allClearButton = document.querySelector("[data-all-clear]");
const previousOperandTextElement = document.getElementById("previous-operand");
const currentOperandTextElement = document.getElementById("current-operand");

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function updateDisplay() {
    currentOperandTextElement.innerText = formatNumber(currentOperand);
    if (operation != null) {
        previousOperandTextElement.innerText = `${formatNumber(previousOperand)} ${operation}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}

function formatNumber(value) {
    if (value === '' || value == null) return '';
    const str = value.toString();
    // handle negative sign
    const sign = str.startsWith('-') ? '-' : '';
    const abs = sign ? str.slice(1) : str;
    const parts = abs.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1];
    // add dot as thousand separator to integer part
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    // use comma as decimal separator for display
    return sign + formattedInteger + (decimalPart != null ? ',' + decimalPart : '');
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

function deleteNumber() {
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '') {
        currentOperand = '0';
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }

    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';

    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    // handle division by zero
    if (operation === '/' && current === 0) {
        currentOperand = 'Error';
        operation = undefined;
        previousOperand = '';
        updateDisplay();
        return;
    }

    switch (operation) {
        case '+': computation = prev + current; break;
        case '-': computation = prev - current; break;
        case '*': computation = prev * current; break;
        case '/': computation = prev / current; break;
        default: return;
    }   

    if (operation === '/') {
        // limit to two decimal places for division
        currentOperand = computation.toFixed(2);
    } else {
        currentOperand = computation.toString();
    }
    operation = undefined;
    previousOperand ='';
    updateDisplay();
}

allClearButton.addEventListener('click', clear);
deleteButton.addEventListener('click', deleteNumber);
equalsButton.addEventListener('click', compute);
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.innerText);
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.innerText);
    });
});

clear();
