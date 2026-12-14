// Задание 1. Линейный алгоритм: сумма двух чисел
{
  const a = Number(prompt("Введите A:"));
  const b = Number(prompt("Введите B:"));
  const sum = a + b;
  console.log("Сумма = " + sum);
}

// Задание 2. Разветвление: проверка числа на четность
{
  const n = Number(prompt("Введите N:"));
  if (n % 2 === 0) {
    console.log("Число четное");
  } else {
    console.log("Число не четное");
  }
}

// Задание 3. Цикл: сумма чисел от 1 до N
{
  const n = Number(prompt("Введите N:"));
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum = sum + i;
    i = i + 1;
  }
  console.log("Сумма = " + sum);
}

// Задание 4. Цикл: поиск максимума из N чисел
{
  const n = Number(prompt("Сколько чисел:"));
  let x = Number(prompt("Введите x:"));
  let max = x;
  let i = 1;
  while (i < n) {
    x = Number(prompt("Введите x:"));
    if (x > max) {
      max = x;
    }
    i = i + 1;
  }
  console.log("max = " + max);
}

// Задание 5. Сортировка массива методом пузырька
{
  const n = Number(prompt("Размер массива:"));
  const a = [];
  for (let k = 0; k < n; k++) {
    a.push(Number(prompt("Введите A[" + k + "]:")));
  }
  let i = n - 1;
  while (i > 0) {
    let j = 0;
    while (j < i) {
      if (a[j] > a[j + 1]) {
        const temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
      }
      j = j + 1;
    }
    i = i - 1;
  }
  console.log("Отсортированный массив: " + a.join(" "));
}
