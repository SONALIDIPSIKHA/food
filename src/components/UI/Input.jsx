export default function Input({
  type = "text",
  placeholder = "",
  value = "",
  onChange = () => {},
  className = "",
  disabled = false,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`input-css ${className}`}
      disabled={disabled}
    />
  );
}