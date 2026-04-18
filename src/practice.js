 export function capitalize(str) {
  if (!str) return str; 
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString (str) {
    return str.split('').reverse().join('')
}

export const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
    if (b === 0) return "Error: Cannot divide by zero";
    return a / b;
  }
};

export function analyzeArray(numbers) {
  if (numbers.length === 0) return null;

  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  const average = sum / numbers.length;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const length = numbers.length;

  return {
    average,
    min,
    max,
    length
  };
}