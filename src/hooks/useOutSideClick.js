import { useEffect, useRef } from "react";

export function useOutSideClick(handler, listenCapturing = true) {
  const ref = useRef();
  useEffect(
    function () {
      function handleClick(e) {
        if (
          ref.current &&
          !ref.current.contains(e.target) && //return true if element isn't Moodal
          !e.target.closest("button") //we apply that handler if user doen't click a button that because if user click opened toggle button then it will be close because of capturing phase then will be open  and that fault because we need to close it
        ) {
          handler();
        }
      }
      document.addEventListener("click", handleClick, listenCapturing);
      return function () {
        document.removeEventListener("click", handleClick, listenCapturing); ////remove this event listener as the component unmounts,
      };
    },
    [handler, listenCapturing],
  );
  return ref;
}
