// === Задание 2.1. Переменные базовых типов с явной аннотацией ===
let courseTitle: string = "Основы TypeScript";
let moduleCount: number = 6;
let isCompleted: boolean = false;
let mentorComment: null = null;
let finalGrade: undefined = undefined;

console.log(courseTitle, moduleCount, isCompleted, mentorComment, finalGrade);

// === Задание 2.2. Неявная типизация (вывод типов компилятором) ===
let language = "TypeScript";   // выведенный тип: string
let releaseYear = 2012;        // выведенный тип: number
let isTyped = true;            // выведенный тип: boolean

console.log(language, releaseYear, isTyped);
// === Задание 2.3. Исправленные переменные ===
let bookTitle: string = "Книга";
bookTitle = "Чистый код";
let pageCount: number = 300;
pageCount = 464;
let isBookRead: boolean = false;
isBookRead = true;

// === Часть 3. Типизированные функции ===

// Задание 3.1. Объявление функций с явной типизацией
function formatPrice(value: number): string {
  return (
    value.toLocaleString("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " ₽"
  );
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
  console.log(message);
}

function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}

function describeUser(name: string, age?: number): string {
  if (age !== undefined) {
    return `${name}, возраст: ${age}`;
  }
  return name;
}

// Задание 3.2. Корректные вызовы
console.log(formatPrice(2590.5));        // 2 590,50 ₽
console.log(clamp(42, 0, 20));           // 20
logMessage("Система запущена");          // Система запущена
console.log(repeat("TS-"));              // TS-TS-
console.log(repeat("Ok ", 3));           // Ok Ok Ok 
console.log(describeUser("Алексей"));    // Алексей
console.log(describeUser("Мария", 21));  // Мария, возраст: 21

formatPrice("100");
clamp(5, 0);
logMessage(123);
repeat("abc", "два");
describeUser("Иван", "двадцать");