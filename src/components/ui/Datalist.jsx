import Input from "./Input";

function Datalist({ options = [], id, onChange, value }) {
  return (
    <>
      <Input
        id={id}
        list={`${id}-options`}
        value={value ?? ""}
        onChange={onChange}
        autoComplete="off"
      />

      <datalist id={`${id}-options`}>
        {options.map((option) => (
          <option key={option.customerName} value={option.customerName} />
        ))}
      </datalist>
    </>
  );
}

export default Datalist;
