import { useState } from "react";
import Form from "../../components/ui/Form";
import Input from "../../components/ui/Input";
import FormRowVertical from "../../components/ui/FormRowVertical";
import { useLogin } from "./useLogin";
import SpinnerMini from "../../components/ui/SpinnerMini";
import styled from "styled-components";
const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  color: var(--color-brand-50);
  background-color: var(--color-brand-600);
  font-size: 1.6rem;
  padding: 1.2rem 2.4rem;
  font-weight: 500;
  &:hover {
    background-color: var(--color-brand-700);
  }
`;
function LoginForm() {
  const { login, isLoading } = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return null;
    login({ email, password });
  }

  return (
    <Form onSubmit={handleSubmit} type="regular">
      <FormRowVertical label="عنوان البريد">
        <Input
          type="email"
          id="email"
          // This makes this form better for password managers
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>
      <FormRowVertical label="الباسورد">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>
      <FormRowVertical>
        <Button size="large" disabled={isLoading}>
          {!isLoading ? "دخول" : <SpinnerMini />}
        </Button>
      </FormRowVertical>
    </Form>
  );
}

export default LoginForm;
