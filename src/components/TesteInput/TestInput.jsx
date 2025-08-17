function TestInput({
  id,
  title,
  name,
  placeholder,
  value,
  required,
  onChange,
  ...rest
}) {
  return (
    <div className="mb-4">
      {' '}
      {/* Container básico */}
      {/* Label usa a prop 'title' */}
      <label className="text-lg font-normal" htmlFor={id}>
        {title}
      </label>
      {/* Input usa as props 'id', 'placeholder', 'value', 'onChange' e outras via '...rest' */}
      <input
        id={id}
        value={value}
        name={name}
        required={required}
        onChange={onChange}
        placeholder={placeholder}
        className="bg-[#888888] rounded-sm py-2 px-4 text-[#171D1F] w-full font-normal text-base focus:border-[#81FE88]"
        {...rest}
      />
    </div>
  );
}

export default TestInput;
