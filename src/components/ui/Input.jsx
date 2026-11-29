import { forwardRef } from "react";
import styled from "styled-components";

const StyledInput = styled.input`
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  padding: 0.8rem 1.2rem;
  box-shadow: var(--shadow-sm);
  width: 100%;
  font-size: 1.6rem;
  color: var(--color-grey-900);
`;
const Input = forwardRef(function Input(props, ref) {
  return <StyledInput {...props} ref={ref} />;
});
export default Input;
