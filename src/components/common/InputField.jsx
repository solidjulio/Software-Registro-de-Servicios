function InputField({ label, name, error, className = '', ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input name={name} className={`field-base ${className}`} {...props} />
      {error ? <span className="mt-2 block text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}

export default InputField;
