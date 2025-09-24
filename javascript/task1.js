"use strict";
document.write('<h1>Задача 1</h1>');
document.write(`<h2>Створити клас, що дозволяє виконувати такі операції над масивами: знаходження кількості додатних, кількості від’ємних, кількість входжень деякого числа (статичні методи)</h2>`);
document.write('<hr>');
if (confirm('Почати тестування?')) {
    class MyArray {
        // Повертає кількість додатних чисел у масиві
        static getCountPositive(arr) {
            return arr.reduce((acc, el) => el > 0 ? acc + 1 : acc, 0);
        }
        // Повертає кількість від’ємних чисел у масиві
        static getCountNegative(arr) {
            return arr.reduce((acc, el) => el < 0 ? acc + 1 : acc, 0);
        }
        // Повертає кількість входжень певного числа num у масиві
        static getCountOccurrences(arr, num) {
            return arr.reduce((acc, el) => el === num ? acc + 1 : acc, 0);
        }
    }
    const arr = [2, 7, -8, 31, -20, 95, 7, -12];
    const num = 7;
    document.write(`Кількість додатніх чисел: ${MyArray.getCountPositive(arr)}`);
    document.write('<br>');
    document.write(`Кількість від’ємних чисел: ${MyArray.getCountNegative(arr)}`);
    document.write('<br>');
    document.write(`Кількість входжень деякого числа: ${MyArray.getCountOccurrences(arr, num)}`);
}
