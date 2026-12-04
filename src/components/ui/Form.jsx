import styled, { css } from "styled-components";

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding: 2.4rem 4rem;
      /* Box */
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      width: 60rem;
    `}
       @media (max-width: 768px) {
    width: 100%;
  }
  font-size: 1.5rem;
  overflow: hidden;
`;
Form.defaultProps = { type: "modal" };
export default Form;
