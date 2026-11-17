import styled from "styled-components";

import Table from "../../components/ui/Table";
// import { formatCurrency } from "../../utils/helpers";
import ButtonIcon from "../../components/ui/ButtonIcon";

const Shipment = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  color: var(--color-grey-600);

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-weight: 500;
  color: var(--color-grey-500);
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
}) {
  return (
    <Table.Row>
      <Shipment>{mark}</Shipment>

      <Shipment>{customerName}</Shipment>

      <Stacked>
        <span>{governorate}</span>
        <span>{address}</span>
      </Stacked>
      <Shipment>{parcels}</Shipment>

      {/* <Amount>{formatCurrency(pay)}</Amount> */}
      <Amount>{pay}</Amount>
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
