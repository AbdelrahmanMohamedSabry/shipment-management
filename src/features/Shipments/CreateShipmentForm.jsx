import DatePicker from "react-multi-date-picker";
import arabic_ar from "react-date-object/locales/arabic_ar";
import gregorian from "react-date-object/calendars/gregorian";
import { useCustomers } from "../customers/useCustomers";
import Spinner from "../../components/ui/Spinner";
import Form from "../../components/ui/Form";
import FormRow from "../../components/ui/FormRow";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useCreateShipment } from "./useCreateShipment";
import Datalist from "../../components/ui/Datalist";
import { useEditShipment } from "./useEditShipment";
import { useState } from "react";
const gregorianArabicLocale = {
  ...arabic_ar,
  months: [
    ["يناير", "يناير"],
    ["فبراير", "فبراير"],
    ["مارس", "مارس"],
    ["أبريل", "أبريل"],
    ["مايو", "مايو"],
    ["يونيو", "يونيو"],
    ["يوليو", "يوليو"],
    ["أغسطس", "أغسطس"],
    ["سبتمبر", "سبتمبر"],
    ["أكتوبر", "أكتوبر"],
    ["نوفمبر", "نوفمبر"],
    ["ديسمبر", "ديسمبر"],
  ],
};
function CreateShipmentForm({ shipmentToEdit = {}, onCloseModal }) {
  const {
    id: editId,
    customerName: editCustomerName,
    mark: editMark,
    governorate: editGovernorate,
    address: editAddress,
    phone: editPhone,
    company: editCompany,
    parcels: editParcels,
    pay: editPay,
    state: editState,
  } = shipmentToEdit;
  const { isLoading, customersData } = useCustomers("");
  const [customerName, setCustomerName] = useState(editCustomerName || "");
  const [mark, setMark] = useState(editMark || "");
  const [governorate, setGovernorate] = useState(editGovernorate || "");
  const [address, setAddress] = useState(editAddress || "");
  const [phone, setPhone] = useState(editPhone || "");
  const [company, setCompany] = useState(editCompany || "");
  const [parcels, setParcels] = useState(editParcels || "");
  const [pay, setPay] = useState(editPay || "");
  const [state, setState] = useState(editState || "");
  const [date, setDate] = useState(new Date() || "");
  const { createShipment, isCreating } = useCreateShipment();
  const { editShipment, isEditing } = useEditShipment();
  const isEditSession = Boolean(editId);
  if (isLoading || isCreating || isEditing) return <Spinner />;
  const selectedCustomer = customersData.find(function (customerData) {
    return customerData.customerName === customerName;
  });

  function handleSubmit(e) {
    const formattedDate = date
      ? `${String(date.getDate()).padStart(2, "0")}/${String(
          date.getMonth() + 1,
        ).padStart(2, "0")}`
      : "";
    e.preventDefault();

    if (!selectedCustomer) return;
    const shipmentData = {
      customerName,
      mark: isEditSession ? mark : selectedCustomer?.mark || "",
      governorate: isEditSession
        ? governorate
        : selectedCustomer?.governorate || "",
      address: isEditSession ? address : selectedCustomer?.address || "",
      phone: isEditSession ? phone : selectedCustomer?.phone || "",
      company: isEditSession ? company : selectedCustomer?.company || "",
      parcels,
      pay,
      state,
      date: formattedDate,
    };

    if (isEditSession) {
      editShipment(
        {
          id: editId,
          newShipmentData: shipmentData,
        },
        {
          onSuccess: () => {
            onCloseModal();
          },
        },
      );
    } else {
      createShipment(shipmentData, {
        onSuccess: () => {
          onCloseModal();
        },
      });
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      {/* First field */}
      <FormRow label="اسم العميل">
        <Datalist
          id="customerName"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          options={customersData}
        ></Datalist>
      </FormRow>
      {isEditSession ? (
        <>
          <FormRow label="ملاحظة">
            <Input
              id="mark"
              value={mark}
              onChange={(e) => setMark(e.target.value)}
            />
          </FormRow>
          <FormRow label="المحافظة">
            <Input
              id="governorate"
              value={governorate}
              onChange={(e) => setGovernorate(e.target.value)}
            />
          </FormRow>
          <FormRow label="العنوان">
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </FormRow>
          <FormRow label="رقم المحمول">
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </FormRow>
          <FormRow label="شركة الشحن">
            <Input
              id="comany"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </FormRow>
        </>
      ) : (
        <>
          <FormRow label="ملاحظة">
            <Input id="mark" value={selectedCustomer?.mark || ""} readOnly />
          </FormRow>
          <FormRow label="المحافظة">
            <Input
              id="governorate"
              value={selectedCustomer?.governorate || ""}
              readOnly
            />
          </FormRow>
          <FormRow label="العنوان">
            <Input
              id="address"
              value={selectedCustomer?.address || ""}
              readOnly
            />
          </FormRow>
          <FormRow label="رقم المحمول">
            <Input id="phone" value={selectedCustomer?.phone || ""} readOnly />
          </FormRow>
          <FormRow label="شركة الشحن">
            <Input
              id="comany"
              value={selectedCustomer?.company || ""}
              readOnly
            />
          </FormRow>
        </>
      )}
      <FormRow label="عدد الطرود">
        <Input
          id="parcels"
          value={parcels}
          onChange={(e) => setParcels(e.target.value)}
        />
      </FormRow>
      <FormRow label="المقابل">
        <Input id="pay" value={pay} onChange={(e) => setPay(e.target.value)} />
      </FormRow>
      <FormRow label="حالة الشحن">
        <Input
          id="state"
          value={state}
          onChange={(e) => setState(e.target.value)}
        />
      </FormRow>
      <div>
        <label style={{ fontSize: "1.5rem" }}>تاريخ الفاتوره</label>
        <DatePicker
          value={date}
          onChange={(val) => setDate(val?.toDate() || null)}
          calendar={gregorian}
          locale={gregorianArabicLocale}
          format="DD/MM/YY"
          style={{
            fontSize: "1.5rem",
            padding: "1.5rem",
            margin: "1rem 12.4rem",
            background: "var(--color-grey-0)",
            color: "var(--color-grey-900)",
          }}
          // containerStyle={{ width: "100%" }}
        />
      </div>

      <Button disabled={isCreating}>
        {isCreating ? "جاري الحفظ..." : "إضافة الشحنة"}
      </Button>
    </Form>
  );
}

export default CreateShipmentForm;
