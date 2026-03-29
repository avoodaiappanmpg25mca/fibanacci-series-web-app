const btn = document.getElementById('btn');
const n = document.getElementById('n');
const result = document.getElementById('result');

btn.addEventListener('click', () => {
    const num = parseInt(n.value);
    if (isNaN(num) || num <= 0) {
        result.textContent = 'Please enter a positive integer.';
        return;
    }

    let fib = [0, 1];
    let output = '';

    for (let i = 0; i < 10; i++) {
        fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    }

    output += 'Fibonacci Series up to ' + num + ' terms: \n\n';

    if (num >= fib.length) {
        for (let i = 0; i < num; i++) {
            output += fib[i] + '\n';
        }
    } else {
        for (let i = 0; i < fib.length; i++) {
            output += fib[i] + '\n';
        }
    }

    result.textContent = output;
});