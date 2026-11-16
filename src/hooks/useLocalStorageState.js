import { useState, useEffect } from "react";
//Keep a React state synchronized with localStorageby two steps
//1-state gets it's value from localStorage ,getting the  isDarkModeState from locaStorage if it exists and if not make it has initial value
//2-state change localStorage  when ever state changing
export function useLocalStorageState(initialState, key) {
  const [value, setValue] = useState(function () {
    //This is lazy initializer.React runs this function only when the state is initialized.
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialState; // return initialState if storedValue =null else storedValue in js not string so if StoredValue="true" it will become true
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key],
  );
  return [value, setValue]; //This makes your custom hook behave like useState.
}
