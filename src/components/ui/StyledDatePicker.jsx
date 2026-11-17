import DatePicker from "react-datepicker";
import styled from "styled-components";

const StyledDatePicker = styled(DatePicker)`
  width: 100%;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  color: var(--color-grey-700);
  font-size: 1.4rem;
  font-family: inherit;
  outline: none;

  &:focus {
    border-color: var(--color-brand-600);
    box-shadow: 0 0 0 2px var(--color-brand-100);
  }
`;

export default StyledDatePicker;
