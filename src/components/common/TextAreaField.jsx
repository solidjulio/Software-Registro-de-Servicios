function TextAreaField({ label, name, error, className = '', ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <textarea name={name} className={`field-base min-h-32 resize-y ${className}`} {...props} />
      {error ? <span className="mt-2 block text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}

export default TextAreaField;
