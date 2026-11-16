import styled from "styled-components";
import { useUser } from "../../features/authentication/useUser";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const FullPage = styled.div`
  background-color: var(--color-grey-50);
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
function ProtectedRoute({ children }) {
  //1-load authentication user
  const { isLoading, isAuthenticated } = useUser();
  const navigate = useNavigate();

  //2- if there is no authenticated user redirect to login
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/login");
  }, [isAuthenticated, isLoading, navigate]);
  //3-while loading show spinner
  if (isLoading)
    return (
      <FullPage>
        <Spinner />;
      </FullPage>
    );
  //4- if there is user render applayout
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
