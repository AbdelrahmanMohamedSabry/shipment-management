import { useState } from "react";
import Form from "../../components/ui/Form";
import Button from "../../components/ui/Button";
import FormRow from "../../components/ui/FormRow";
import Input from "../../components/ui/Input";
import Spinner from "../../components/ui/Spinner";
import { useCreateCustomer } from "./useCreateCustomer";
import Select from "../../components/ui/Select";
function CreateCustomerForm({ onCloseModal }) {
  const [customerName, setCustomerName] = useState("");
  const [mark, setMark] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const { createCustomer, isCreating } = useCreateCustomer();
  function handleSubmit(e) {
    e.preventDefault();

    const customerData = {
      customerName,
      mark,
      governorate,
      address,
      phone,
      company,
    };
    createCustomer(customerData, {
      onSuccess: () => {
        onCloseModal();
      },
    });
  }
  const companies = [
    { value: "اختيار يدوى", label: "اختيار يدوى" },
    { value: "f", label: "f" },
    { value: "b", label: "b" },
    { value: "دقهليه", label: "دقهليه" },
    { value: "ابوشاهين", label: "ابوشاهين" },
    { value: "e", label: "e" },
    { value: "مكتب", label: "مكتب" },
    { value: "موقف", label: "موقف" },
    { value: "عجمية", label: "عجمية" },
  ];
  if (isCreating) return <Spinner />;
  return (
    <Form onSubmit={handleSubmit}>
      {/* First field */}
      <FormRow label="اسم العميل">
        <Input
          id="customerName"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          autoComplete="off"
        />
      </FormRow>

      <FormRow label="المحافظه">
        <Input
          id="governorate"
          value={governorate}
          onChange={(e) => setGovernorate(e.target.value)}
          autoComplete="off"
        />
      </FormRow>
      <FormRow label="العنوان">
        <Input
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          autoComplete="off"
        />
      </FormRow>
      <FormRow label="رقم المحمول">
        <Input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="off"
        />
      </FormRow>
      <FormRow label="شركة الشحن">
        <Select
          id="comany"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          options={companies}
        />
      </FormRow>
      <FormRow label="ملاحظة">
        <Input
          id="mark"
          value={mark}
          onChange={(e) => setMark(e.target.value)}
          autoComplete="off"
        />
      </FormRow>
      <Button disabled={isCreating}>
        {isCreating ? "جاري الحفظ..." : "إضافة عميل جديد"}
      </Button>
    </Form>
  );
}
export default CreateCustomerForm;
