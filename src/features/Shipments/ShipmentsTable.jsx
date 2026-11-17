import Table from "../../components/ui/Table";
import ShipmentRow from "./ShipmentRow";

function ShipmentsTable({
  selectedShipmentsId,
  setSelectedShipmentsId,
  shipments,
}) {
  function handleSelect(id) {
    setSelectedShipmentsId((ids) =>
      ids.includes(id)
        ? ids.filter((shipmentID) => shipmentID !== id)
        : [...ids, id],
    );
  }
  return (
    <Table columns="1fr 2fr 1fr 1fr  1fr 1fr 1fr 1fr 1fr 1fr">
      <Table.Header>
        <div>ملحوظه</div>
        <div>اسم العميل</div>
        <div> العنوان</div>
        <div>الطرود</div>
        <div>المبلغ المستحق</div>
        <div>شركة الشحن</div>
        <div>رقم الهاتف</div>
        <div>تاريخ الفاتوره</div>
        <div>حالة الشحن</div>
        <div>اجراءات</div>
      </Table.Header>
      <Table.Body
        data={shipments}
        render={(shipment) => (
          <ShipmentRow
            key={shipment.id}
            shipment={shipment}
            onSelect={handleSelect}
            isSelected={selectedShipmentsId.includes(shipment.id)}
          />
        )}
      />
    </Table>
  );
}
export default ShipmentsTable;
