import styled from "styled-components";
import UserAvatar from "../../features/authentication/UserAvatar";
import HeaderMenu from "../ui/HeaderMenu";
function Header() {
  const StyledHeader = styled.header`
    padding: 1rem;
    background-color: var(--color-grey-0);
    border: 2px solid var(--color-grey-100);
    display: flex;
    gap: 2.4rem;
    align-items: center;
    justify-content: space-between;
  `;
  return (
    <StyledHeader>
      <UserAvatar />
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
