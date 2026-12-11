import UpdatePasswordForm from "../features/authentication/UpdatePasswordForm";
import UpdateUserDataForm from "../features/authentication/UpdateUserDataForm";
import Heading from "../components/ui/Heading";
import Row from "../components/ui/Row";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import SignupForm from "../features/authentication/SignupForm";
import styled from "styled-components";
import { useUser } from "../features/authentication/useUser";
const ADMIN_EMAIL = "abdosabry@gmail.com";
const Main = styled.main`
  padding: 4rem;
  background-color: var(--color-grey-50);
  border: 2px solid var(--color-grey-100);
  margin: 10 auto;
`;
const Container = styled.div`
  max-width: 100rem;
  margin: 0 auto;
  display: flex;
  gap: 1.5rem;
  flex-direction: column;
`;
function Account() {
  const { user, isLoading } = useUser();
  const canCreateAccount =
    !isLoading && user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
  return (
    <Container>
      {canCreateAccount && (
        <Main>
          <Modal>
            <Heading as="h1">انشاء حساب جديد</Heading>

            <Modal.Open opens="signup-form">
              <Button size="large">انشاء مستخدم جديد</Button>
            </Modal.Open>
            <Modal.Window name="signup-form">
              <SignupForm />
            </Modal.Window>
          </Modal>
        </Main>
      )}
      <Main>
        <Row>
          <Heading as="h3"> تحديث بيانات المستخدم</Heading>
          <UpdateUserDataForm />
        </Row>
      </Main>
      <Main>
        <Row>
          <Heading as="h3">تحديث الباسورد</Heading>
          <UpdatePasswordForm />
        </Row>
      </Main>
    </Container>
  );
}

export default Account;
