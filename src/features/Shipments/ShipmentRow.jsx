import styled from "styled-components";

import Table from "../../components/ui/Table";
// import { formatCurrency } from "../../utils/helpers";
import ButtonIcon from "../../components/ui/ButtonIcon";
const CustomerName = styled.div`
  ${(props) =>
    props.$isRepeated &&
    `
      background-color: var(   --color-grey-200);
      padding: 0.3rem 0.5rem;
      border-radius: 4px;
      
      
    `}
`;
const Shipment = styled.div``;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  & > * {
    color: inherit;
  }
`;

function ShipmentRow({
  shipment: {
    id,
    mark,
    customerName,
    governorate,
    address,
    parcels,
    pay,
    company,
    phone,
    date,
    state,
  }, // that step is important because when we call onSelect=handleSelect(customerName)  not handleSelect(shipment.customerName)
  isSelected,
  onSelect,
  isRepeated,
}) {
  return (
    <Table.Row isSelected={isSelected}>
      <Shipment>{mark}</Shipment>
      <CustomerName $isRepeated={isRepeated}>{customerName}</CustomerName>

      <Stacked>
        <span>{governorate}</span>
        <span>{address}</span>
      </Stacked>
      <Shipment>{parcels}</Shipment>

      {/* <Amount>{formatCurrency(pay)}</Amount> */}
      <Shipment>{pay}</Shipment>
      <Shipment>{company}</Shipment>
      <Shipment>{phone}</Shipment>
      <Shipment>{date}</Shipment>
      <Shipment>{state}</Shipment>
      <Shipment>
        <ButtonIcon onClick={() => onSelect(id)}>
          {isSelected ? "✅" : "🟩"}
        </ButtonIcon>
      </Shipment>
    </Table.Row>
  );
}

export default ShipmentRow;
