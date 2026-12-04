import { useState } from "react";
import Form from "../../components/ui/Form";
import Button from "../../components/ui/Button";
import FormRow from "../../components/ui/FormRow";
import Input from "../../components/ui/Input";
import Spinner from "../../components/ui/Spinner";
import { useEditCustomer } from "./useEditCustomer";
// import Select from "../../components/ui/Select";
import { useCustomers } from "./useCustomers";
import toast from "react-hot-toast";
// import Datalist from "../../components/ui/Datalist";
import Datalist from "../../components/ui/Datalist";

import { useDeleteCustomer } from "./useDeleteCustomer";
function EditCustomerForm({ onCloseModal }) {
  const [customerName, setCustomerName] = useState("");
  const [mark, setMark] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const { isLoading, customersData = [] } = useCustomers("");
  const { deleteCustomer, isDeleting } = useDeleteCustomer();
  const { editCustomer, isEditing } = useEditCustomer();
  const selectedCustomer = customersData.find(
    (customerData) => customerData.customerName === customerName,
  );
  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedCustomer) {
      toast.error("من فضلك اختر العميل أولاً");
      return;
    }

    const newCustomerData = {
      customerName,
      governorate,
      address,
      phone,
      company,
      mark,
    };

    editCustomer(
      {
        id: selectedCustomer.id,
        newCustomerData,
      },
      {
        onSuccess: () => {
          onCloseModal();
        },
      },
    );
  }

  if (isEditing || isDeleting) return <Spinner />;
  return (
    <>
      <Form onSubmit={handleSubmit}>
        {/* First field */}
        <FormRow label="اسم العميل">
          <Datalist
            id="customerName"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            options={customersData}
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
          <Input
            id="comany"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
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
        <Button disabled={isEditing}>
          {isEditing || isLoading ? "جاري الحفظ..." : " تعديل بيانات عميل"}
        </Button>
      </Form>
      <FormRow>
        <Button
          variation="danger"
          onClick={() =>
            deleteCustomer(selectedCustomer.id, {
              onSuccess: () => {
                onCloseModal();
              },
            })
          }
        >
          ازالة ذلك العميل
        </Button>
      </FormRow>
    </>
  );
}
export default EditCustomerForm;
