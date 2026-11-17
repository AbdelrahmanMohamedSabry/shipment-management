import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import FileInput from "../../components/ui/FileInput";
import Form from "../../components/ui/Form";
import FormRow from "../../components/ui/FormRow";
import Input from "../../components/ui/Input";
import { useUser } from "./useUser";
import { useUpdateUser } from "./useUpdateUser";

function UpdateUserDataForm() {
  // We don't need the loading state, and can immediately use the user data, because we know that it has already been loaded at this point

  const { user, isLoading } = useUser();

  const [fullName, setFullName] = useState("");
  const [avatar, setAvatar] = useState(null);

  const { updateUser, isUpdating } = useUpdateUser();
  const currentFullName = user?.user_metadata?.fullName ?? "";

  // Update state when user data becomes available
  useEffect(() => {
    if (user) {
      setFullName(currentFullName);
    }
  }, [user, currentFullName]);

  if (isLoading) return <p>Loading user data...</p>;

  if (!user) return <p>Please log in first.</p>;

  const email = user.email;

  // Keep the rest of your existing component here...

  function handleSubmit(e) {
    e.preventDefault();
    if (!fullName) return null;
    updateUser(
      { fullName, avatar },
      {
        onSuccess: () => {
          setAvatar(null);
          e.target.reset();
        },
      },
    );
  }
  function handleCancel() {
    setFullName(currentFullName);
    setAvatar(null);
  }
  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label="عنوان البريد">
        <Input value={email} disabled />
      </FormRow>
      <FormRow label="الاسودم كامل">
        <Input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          id="fullName"
          disabled={isUpdating}
        />
      </FormRow>
      <FormRow label="الصورة الشخصيه">
        <FileInput
          id="avatar"
          accept="image/*"
          onChange={(e) => setAvatar(e.target.files[0])}
          disabled={isUpdating}
        />
      </FormRow>
      <FormRow>
        <Button
          type="reset"
          onClick={handleCancel}
          variation="secondary"
          disabled={isUpdating}
        >
          إلغاء
        </Button>
        <Button disabled={isUpdating}>تحديث الحساب</Button>
      </FormRow>
    </Form>
  );
}

export default UpdateUserDataForm;
