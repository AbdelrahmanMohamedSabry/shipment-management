import { Outlet } from "react-router-dom";
import Header from "./Header";
// import styled from "styled-components";
// const Main = styled.main`
//   padding: 4rem;
//   background-color: var(--color-grey-50);
//   border: 2px solid var(--color-grey-100);
//   overflow: scroll;
// `;
// const StyledAppLayout = styled.div`
//   display: grid;
//   height: 100vh;

//   grid-template-columns: 26rem 1fr;
//   grid-template-rows: auto 1fr;
// `;
// const Container = styled.div`
//   max-width: 120rem;
//   margin: 0 auto;
//   display: flex;
//   gap: 3.2rem;
//   flex-direction: column;
// `;
function Applayout() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default Applayout;
