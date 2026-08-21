function CheckboxGroup({ field, value, otherValue, detailsValue, onChange, onOtherChange, onDetailChange }) {
  const toggle = (option) => {
    const next = value.includes(option)
      ? value.filter((v) => v !== option)
      : [...value, option];
    onChange(field.name, next);
  };

  return (
    <div className="field">
      <p className="field-label">{field.label}</p>
      <div className="option-grid">
        {field.options.map((option) => {
          const checked = value.includes(option);
          return (
            <div key={option} className={field.subInput ? "option-with-sub" : undefined}>
              <label className="option">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(option)}
                />
                <span>{option}</span>
              </label>
              {field.subInput && checked && (
                <input
                  type="text"
                  className="sub-input"
                  placeholder={`Which ${option.toLowerCase()}?`}
                  value={(detailsValue && detailsValue[option]) || ""}
                  onChange={(e) => onDetailChange(field.name, option, e.target.value)}
                />
              )}
            </div>
          );
        })}
        {field.other && (
          <label className="option option-other">
            <input
              type="checkbox"
              checked={value.includes("Other")}
              onChange={() => toggle("Other")}
            />
            <span>Other:</span>
            <input
              type="text"
              className="other-input"
              value={otherValue || ""}
              onChange={(e) => onOtherChange(`${field.name}Other`, e.target.value)}
              disabled={!value.includes("Other")}
            />
          </label>
        )}
      </div>
    </div>
  );
}

function RadioGroup({ field, value, onChange }) {
  return (
    <div className="field">
      <p className="field-label">{field.label}</p>
      <div className="option-grid">
        {field.options.map((option) => (
          <label key={option} className="option">
            <input
              type="radio"
              name={field.name}
              checked={value === option}
              onChange={() => onChange(field.name, option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function TextInput({ field, value, onChange }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={field.name}>
        {field.label}
        {field.required && <span className="required"> *</span>}
      </label>
      <input
        id={field.name}
        type="text"
        value={value}
        required={field.required}
        onChange={(e) => onChange(field.name, e.target.value)}
      />
    </div>
  );
}

function TextArea({ field, value, onChange }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={field.name}>
        {field.label}
      </label>
      <textarea
        id={field.name}
        rows={3}
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
      />
    </div>
  );
}

export default function FormField({ field, formData, onChange, onDetailChange }) {
  switch (field.type) {
    case "checkbox":
      return (
        <CheckboxGroup
          field={field}
          value={formData[field.name]}
          otherValue={formData[`${field.name}Other`]}
          detailsValue={formData[`${field.name}Details`]}
          onChange={onChange}
          onOtherChange={onChange}
          onDetailChange={onDetailChange}
        />
      );
    case "radio":
      return <RadioGroup field={field} value={formData[field.name]} onChange={onChange} />;
    case "textarea":
      return <TextArea field={field} value={formData[field.name]} onChange={onChange} />;
    default:
      return <TextInput field={field} value={formData[field.name]} onChange={onChange} />;
  }
}
