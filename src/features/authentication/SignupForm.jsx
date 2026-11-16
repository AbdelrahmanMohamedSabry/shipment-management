import { useForm } from "react-hook-form";
import Button from "../../components/ui/Button";
import Form from "../../components/ui/Form";
import FormRow from "../../components/ui/FormRow";
import Input from "../../components/ui/Input";
import { useSignup } from "./useSignup";

// Email regex: /\S+@\S+\.\S+/

function SignupForm() {
  const { signup, isLoading } = useSignup();

  const { register, formState, getValues, handleSubmit, reset } = useForm({
    mode: "onTouched", //Validate an input after the user has focused it and then left it (blurred).
  });
  //   "onSubmit"	When you submit the form
  // "onBlur"	When you leave an input
  // "onChange"	Every time the value changes
  // "onTouched"	After the input has been touched and then blurred
  const { errors } = formState;

  function onSubmit({ fullName, email, password }) {
    signup(
      { fullName, email, password },
      {
        onSettled: () => reset(),
      },
    );
  } //called when we submit or validation at pass or email happens.
  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="الاسم كامل" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isLoading}
          {...register("fullName", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="عنوان البريد" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isLoading}
          {...register("email", {
            required: "This field is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please provide a valid email address",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="الباسورد(3 احرف على الاقل)"
        error={errors?.password?.message}
      >
        <Input
          type="password"
          id="password"
          disabled={isLoading}
          {...register("password", {
            required: "This field is required",
            minLength: {
              value: 3,
              message: "الباسورد يحتاج على الاقل 8 احرف",
            },
          })}
        />
      </FormRow>

      <FormRow label="اعادة الباسورد" error={errors?.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isLoading}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              value === getValues().password || "الباسورد يجب ان يكون مطابق",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          إلغاء
        </Button>
        <Button disabled={isLoading}>انشاء مستخدم جديد</Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
