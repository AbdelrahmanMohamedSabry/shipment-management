import { createContext, useContext } from "react";
import styled from "styled-components";
// import Empty from "./Empty"

const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
`;
const StyledTable = styled.div`
  border: 0.5px solid var(--color-grey-400);
  border-radius: 7px;
  /* Prevent columns from shrinking on small screens */
  min-width: 800px;
`;

const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  column-gap: 1rem;
  align-items: center;
  transition: none;
`;

const StyledHeader = styled(CommonRow)`
  padding: 0.6rem 2.4rem;
  border-bottom: 0.5px solid var(--color-grey-400);
  text-transform: uppercase;
`;

const StyledRow = styled(CommonRow)`
  padding: 0.4rem 2.4rem;
  &:not(:last-child) {
    border-bottom: 0.5px solid var(--color-grey-400);
  }
  ${(props) =>
    props.$isSelected &&
    `
      background-color: var(--color-grey-100);
    `}
`;

const StyledBody = styled.section`
  /* margin: 0.4rem 0; */
`;

const Empty = styled.p`
  font-size: 1.6rem;
  font-weight: 500;
  text-align: center;
  margin: 2.4rem;
`;
const TableContext = createContext();
function Table({ columns, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <TableContainer>
        <StyledTable role="table">{children}</StyledTable>
      </TableContainer>
    </TableContext.Provider>
  );
}
function Header({ children }) {
  const { columns } = useContext(TableContext);
  return (
    <StyledHeader role="row" columns={columns} as="header">
      {children}
    </StyledHeader>
  );
}
function Row({ children, isSelected }) {
  const { columns } = useContext(TableContext);
  return (
    <StyledRow $isSelected={isSelected} role="row" columns={columns}>
      {children}
    </StyledRow>
  );
}
function Body({ data, render }) {
  if (!data.length) return <Empty>لا يوجد اى شحنات مركونه</Empty>;

  return <StyledBody role="row">{data.map(render)} </StyledBody>;
}

Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
export default Table;
