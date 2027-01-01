export default function Input({
  type,
  className,
  name,
  value,
  placeholder,
  setInput,
}) {
  return (
    <>
      <input
        type={type}
        className={className}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setInput(e.target.value)}
      />
    </>
  );
}
