function SelectField({ label, name, options, error, className = '', placeholder = 'Selecciona', ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select name={name} className={`field-base ${className}`} {...props}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}

export default SelectField;
