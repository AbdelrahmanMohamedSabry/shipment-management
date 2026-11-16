import { useState } from "react";
import ShipmentsHeader from "../features/Shipments/ShipmentsHeader";
import ShipmentsTable from "../features/Shipments/ShipmentsTable";
import PrintShipments from "../features/Shipments/PrintShipments";
import { useShipments } from "../features/Shipments/useShipments";
import Spinner from "../components/ui/Spinner";

function Shipments() {
  const [selectedShipmentsId, setSelectedShipmentsId] = useState([]); //selectedShipmentsId
  const { shipments, isLoading, error } = useShipments();

  if (error) {
    console.log(error);
  }
  if (isLoading) return <Spinner />;
  function handlePrint() {
    if (selectedShipmentsId.length === 0) {
      alert("Please select at least one shipment");
      return;
    }
    window.print();
  }

  return (
    <>
      <ShipmentsHeader
        setSelectedShipmentsId={setSelectedShipmentsId}
        selectedShipmentsId={selectedShipmentsId}
        shipments={shipments}
        onPrint={handlePrint}
      />

      <ShipmentsTable
        selectedShipmentsId={selectedShipmentsId}
        setSelectedShipmentsId={setSelectedShipmentsId}
        shipments={shipments}
      ></ShipmentsTable>
      <div className="print-area">
        <PrintShipments
          shipments={shipments}
          selectedShipmentsId={selectedShipmentsId}
        />
      </div>
    </>
  );
}

export default Shipments;
