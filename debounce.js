import { storage } from "/UseStorage.js";
export function deb(fn, delay) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      const value = document.getElementById("search").value;
      if (value) storage.save(value);

      fn.apply(this, args);
    }, delay);
  };
}