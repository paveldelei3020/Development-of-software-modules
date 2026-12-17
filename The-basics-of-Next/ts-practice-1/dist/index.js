import { createBook, markAsRead, getBookInfo, countReadBooks, } from "./library.js";
const studentName = "Анна";
const studentAge = 20;
const isEnrolled = true;
const middleName = null;
const hobby = undefined;
const city = "Москва";
const population = 12_000_000;
const isCapital = true;
let userName = null;
userName = studentName;
function formatPrice(value) {
    return (value.toLocaleString("ru-RU", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }) + " ₽");
}
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
function logMessage(message) {
    console.log(message);
}
function repeat(text, times = 2) {
    return text.repeat(times);
}
function describeUser(name, age) {
    if (age !== undefined) {
        return `${name}, возраст: ${age}`;
    }
    return name;
}
logMessage(`Студент: ${studentName}, возраст: ${studentAge}, в вузе: ${isEnrolled}`);
logMessage(`Пустые значения: ${String(middleName)}, ${String(hobby)}, ${userName}`);
logMessage(`Город: ${city}, население: ${population}, столица: ${isCapital}`);
console.log(formatPrice(1234.5));
console.log(clamp(15, 0, 10));
logMessage("Привет");
console.log(repeat("abc"));
console.log(describeUser("Иван"));
console.log(describeUser("Иван", 25));
const books = [
    createBook("1984", "Джордж Оруэлл", 1949),
    createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
    createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
];
if (books[0] && books[2]) {
    books[0] = markAsRead(books[0]);
    books[2] = markAsRead(books[2]);
}
books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
