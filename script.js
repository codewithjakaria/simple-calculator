const display = document.getElementById('display');

    function getNumber(num) {
        display.value += num;
    }

    function getOperator(op) {
        display.value += op;
    }

    function clearDisplay() {
        display.value = '';
    }

    function calculate() {
        
            display.value = eval(display.value);
        
        
    }