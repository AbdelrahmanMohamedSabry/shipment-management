import styled from "styled-components";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import CreateShipmentForm from "./CreateShipmentForm";
import ConfirmDelete from "../../components/ui/ConfirmDelete";
import { useChargeShipment } from "./useChargeShipments";
import { useEffect, useState } from "react";
import Select from "../../components/ui/Select";
import CreateCustomerForm from "../customers/CreateCustomerForm";
import EditCustomerForm from "../customers/EditCustomerForm";

const StyledShipmentsHeader = styled.ul`
  display: flex;
  gap: 2rem;
  padding: 2rem;
  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    /* grid-template-rows: 1fr auto; */
  }
`;

function ShipmentsHeader({
  setSelectedShipmentsId,
  selectedShipmentsId,
  onPrint,
  shipments,
}) {
  const { deleteShipments, isDeleting } = useChargeShipment();
  const [selectedCompany, setSelectedCompany] = useState("");

  const companies = [
    { value: "اختيار يدوى", label: "اختيار يدوى" },
    { value: "f", label: "f" },
    { value: "b", label: "b" },
    { value: "دقهليه", label: "دقهليه" },
    { value: "ابوشاهين", label: "ابوشاهين" },
    { value: "e", label: "e" },
    { value: "عجمية", label: "عجمية" },
    { value: "f+e", label: "f+e" },
    { value: "الجميع", label: "الجميع" },
  ];
  const fChargesId = shipments
    .filter((shipment) => shipment.company === "f" && shipment.state == "شحن")
    .map((shipment) => shipment.id);
  const bChargesId = shipments
    .filter((shipment) => shipment.company === "b" && shipment.state == "شحن")
    .map((shipment) => shipment.id);
  const dakChargesId = shipments
    .filter(
      (shipment) => shipment.company === "دقهليه" && shipment.state == "شحن",
    )
    .map((shipment) => shipment.id);
  const shChargesId = shipments
    .filter(
      (shipment) => shipment.company === "ابوشاهين" && shipment.state == "شحن",
    )
    .map((shipment) => shipment.id);
  const eChargesId = shipments
    .filter((shipment) => shipment.company === "e" && shipment.state == "شحن")
    .map((shipment) => shipment.id);
  const aChargesId = shipments
    .filter(
      (shipment) => shipment.company === "عجمية" && shipment.state == "شحن",
    )
    .map((shipment) => shipment.id);
  const feChargesId = shipments
    .filter(
      (shipment) =>
        (shipment.company == "e" || shipment.company == "f") &&
        shipment.state == "شحن",
    )
    .map((shipment) => shipment.id);
  const allChargesId = shipments.map((shipment) => shipment.id);
  const getChargesId = (selectedCompany) => {
    switch (selectedCompany) {
      case "f":
        return fChargesId;

      case "b":
        return bChargesId;

      case "دقهليه":
        return dakChargesId;

      case "ابوشاهين":
        return shChargesId;

      case "e":
        return eChargesId;

      case "عجمية":
        return aChargesId;

      case "f+e":
        return feChargesId;

      case "الجميع":
        return allChargesId;

      default:
        return selectedShipmentsId;
    }
  };

  // setSelectedShipmentsId(chargesId);
  const selectedShipments = shipments.filter((shipment) =>
    selectedShipmentsId.includes(shipment.id),
  );
  const selectedShipmentsName = selectedShipments
    .map((shipment) => shipment.customerName)
    .join(" - ");
  useEffect(
    function () {
      function callback(e) {
        if (e.code === "Escape") {
          setSelectedShipmentsId([]);
          setSelectedCompany("اختيار يدوى");
        }
      }
      document.addEventListener("keydown", callback);
      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [setSelectedShipmentsId],
  );

  return (
    <StyledShipmentsHeader>
      <Select
        id="selectedCompany"
        value={selectedCompany}
        onChange={(e) => {
          const company = e.target.value;
          setSelectedCompany(company);
          if (company !== "اختيار يدوى") {
            setSelectedShipmentsId(getChargesId(company));
          }
        }}
        options={companies}
      />

      <Modal>
        <Modal.Open opens="shipment-form">
          <Button size="large"> اضافه شحنة جديده</Button>
        </Modal.Open>
        <Modal.Window name="shipment-form">
          <CreateShipmentForm />
        </Modal.Window>
        <Modal.Open opens="creatingCustomer-form">
          <Button size="large"> اضافه عميل جديد</Button>
        </Modal.Open>
        <Modal.Window name="creatingCustomer-form">
          <CreateCustomerForm />
        </Modal.Window>
        <Modal.Open opens="editingCustomer-form">
          <Button size="large">تعديل/حذف بيانات عميل </Button>
        </Modal.Open>
        <Modal.Window name="editingCustomer-form">
          <EditCustomerForm />
        </Modal.Window>
        {selectedShipmentsId.length === 1 && (
          <>
            <Modal.Open opens="shipment-edit-form">
              <Button>تعديل</Button>
            </Modal.Open>
            <Modal.Window name="shipment-edit-form">
              <CreateShipmentForm shipmentToEdit={selectedShipments[0]} />
            </Modal.Window>
          </>
        )}
      </Modal>
      {selectedShipmentsId.length > 0 && (
        <>
          <Modal>
            <Modal.Open opens="charge">
              <Button>شحن</Button>
            </Modal.Open>

            <Modal.Window name="charge">
              <ConfirmDelete
                resourceName={selectedShipmentsName}
                disabled={isDeleting}
                onConfirm={(onCloseModal) => {
                  deleteShipments(selectedShipmentsId, {
                    onSuccess: () => {
                      onCloseModal?.();
                      setSelectedShipmentsId([]);
                    },
                  });
                }}
              />
            </Modal.Window>
          </Modal>
          <Button onClick={onPrint}>طباعه</Button>
        </>
      )}
    </StyledShipmentsHeader>
  );
}
export default ShipmentsHeader;
