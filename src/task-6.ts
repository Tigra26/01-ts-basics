function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

getFirstElement<number>([1, 2, 3]);           // 1
getFirstElement<string>(["a", "b", "c"]);     // "a"
getFirstElement<boolean>([true, false, true]); // true



// Переконайся, що тип елемента, який повертається, точно відповідає типу елементів у масиві.
// getFirstElement<number>([1, 2, "3"]); // Error

// Перевір, що TypeScript не дозволяє передати масив змішаних типів без відповідного типу.
//getFirstElement<number | string>([1, "a", 2, true]); // Error

