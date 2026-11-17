import styled from "styled-components";
import Table from "../../components/ui/Table";
import Modal from "../../components/ui/Modal";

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
`;

function ShipmentRowToPrint({ shipment }) {
  return (
    <Table.Row>
      <Modal>
        <Shipment>{shipment.customerName}</Shipment>

        <Stacked>
          <span>{shipment.governorate}</span>
          <span>{shipment.address}</span>
        </Stacked>
        <Shipment>{shipment.parcels}</Shipment>

        <Amount>{shipment.pay}</Amount>
        <Shipment>{shipment.company}</Shipment>
        <Shipment>{shipment.phone}</Shipment>
        <Shipment>{shipment.state}</Shipment>
      </Modal>
    </Table.Row>
  );
}

export default ShipmentRowToPrint;
