import Table from "../../components/ui/Table";
import ShipmentRowToPrint from "./ShipmentRowToPrint";

function PrintShipments({ selectedShipmentsId, shipments }) {
  const selectedShipments = shipments.filter((shipment) =>
    selectedShipmentsId.includes(shipment.id),
  );
  return (
    <Table className="print-area" columns="1fr 2fr 1fr 1fr  1fr 1fr 1fr">
      <Table.Header>
        <div>اسم العميل</div>
        <div> العنوان</div>
        <div>الطرود</div>
        <div>المبلغ المستحق</div>
        <div>شركة الشحن</div>
        <div>رقم الهاتف</div>
      </Table.Header>
      <Table.Body
        data={selectedShipments}
        render={(shipment) => (
          <ShipmentRowToPrint key={shipment.id} shipment={shipment} />
        )}
      />
    </Table>
  );
}

export default PrintShipments;
