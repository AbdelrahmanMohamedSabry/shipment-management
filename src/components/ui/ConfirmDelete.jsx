import styled from "styled-components";
import Button from "./Button";
import Heading from "./Heading";

const StyledConfirmDelete = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    /* color: var(--color-grey-500); */
    margin-bottom: 1.2rem;
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
  @media (max-width: 768px) {
    width: 90%;
    padding: 0px;
    gap: 0.8rem;
  }
`;

function ConfirmDelete({ resourceName, onConfirm, disabled, onCloseModal }) {
  function handleConfirm() {
    onConfirm(onCloseModal);
  }
  return (
    <StyledConfirmDelete>
      <Heading as="h3">شحن البضاعه</Heading>
      <Heading as="h4"> {resourceName} هل انتا متاكد من شحن تلك الشحنه</Heading>
      <div>
        <Button
          variation="secondary"
          disabled={disabled}
          onClick={onCloseModal}
        >
          الغاء
        </Button>
        <Button variation="danger" disabled={disabled} onClick={handleConfirm}>
          شحن
        </Button>
      </div>
    </StyledConfirmDelete>
  );
}

export default ConfirmDelete;
