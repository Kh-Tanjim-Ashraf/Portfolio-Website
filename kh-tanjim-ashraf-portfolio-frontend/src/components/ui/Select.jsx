export default function Select({ className, optionsArray }) {
  return (
    <select className={className}>
      {optionsArray.map((option, index) => (
        <option key={index} value={option.value}>
          {option.name}
        </option>
      ))}
    </select>
  );
}
