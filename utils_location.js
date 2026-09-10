/**
 * Utility functions for handling user data and database operations.
 */

export function logWindowLocation() {
  if (typeof document !== 'undefined' && typeof window !== 'undefined') {
    // eslint-disable-next-line no-undef
    document.write(window.location);
  } else {
    console.error('document or window is not defined');
  }
}

export function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function toTitleCase(str) {
  return str.replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

export function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < Math.sqrt(num) + 1; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

export function reverseString(str) {
  return str.split('').reverse().join('');
}

export function factorial(num) {
  if (num === 0 || num === 1) return 1;
  return num * factorial(num - 1);
}

export function findMax(arr) {
  return Math.max(...arr);
}

export function sortArray(arr) {
  return arr.sort((a, b) => {
    return a - b;
  });
}

export function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

export function toKebabCase(str) {
  return str.replace(/\s+/g, '-').toLowerCase();
}
