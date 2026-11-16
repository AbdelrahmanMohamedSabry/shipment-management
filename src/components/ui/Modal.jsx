import { cloneElement, createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
// import { HiXMark } from "react-icons/hi2";
import styled from "styled-components";
import { useOutSideClick } from "../../hooks/useOutSideClick";

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 3.2rem 4rem;
  transition: all 0.5s;
  color: var(--color-grey-500);
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;
//1- creating context
const ModalContext = createContext();
// 2. Create parent component for passing  states values for children
function Modal({ children }) {
  const [openName, setOpenName] = useState("");
  const open = setOpenName; // Abstraction and encapsulation of state for sharing it to another component
  const close = () => setOpenName("");

  return (
    <ModalContext.Provider value={{ open, close, openName }}>
      {children}
    </ModalContext.Provider>
  );
}

// 3. Create child components to help implementing the common task
function Open({ children, opens: opensWindowName }) {
  // button which have onClick function modal  NEW CABIN OR modal CABIN-TABLE
  const { open } = useContext(ModalContext);
  return cloneElement(children, { onClick: () => open(opensWindowName) }); //returning new clone of children button with new props onClick event  handler
  //we can't add or access the open variable from child Modal.jsx to button  at  parent AddCabin.jsx   directly:-
  // so  CloneElement for passing props from child to parent  by
  //cloneElement lets you create a new React element using another element as a starting point.
  //const clonedElement = cloneElement(element, props, ...children)
}
function Window({ children, name }) {
  const { openName, close } = useContext(ModalContext);
  const outSideModalRef = useOutSideClick(close);
  // the job of that hook is
  // 1- closing modal window when user click outSide modal
  // 2-  returning ref which  so  const outSideModalRef = useRef();  innstead of declaring useRef at Modal
  if (name !== openName) return null;

  return createPortal(
    <Overlay>
      <StyledModal ref={outSideModalRef}>
        <Button onClick={close}>
          {/* <HiXMark /> */}
          <span>x</span>
        </Button>
        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </StyledModal>
    </Overlay>,
    document.body,
  );
}

// 4. Add child components as proeprties to parent component
Modal.Window = Window;
Modal.Open = Open;
export default Modal;
