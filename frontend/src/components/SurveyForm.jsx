import { useState } from "react";
import { sections, initialFormState } from "../formConfig";
import FormField from "./FormField";
import { submitSurvey } from "../api";

export default function SurveyForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (fieldName, option, value) => {
    setFormData((prev) => ({
      ...prev,
      [`${fieldName}Details`]: { ...prev[`${fieldName}Details`], [option]: value },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "submitting", message: "" });
    try {
      await submitSurvey(formData);
      setStatus({ state: "success", message: "Survey submitted successfully. Thank you!" });
      setFormData(initialFormState);
    } catch (err) {
      setStatus({ state: "error", message: err.message || "Failed to submit survey." });
    }
  };

  return (
    <form className="survey-form" onSubmit={handleSubmit}>
      <header className="survey-header">
        <h1>Restaurant Supplier / Vendor Market Survey Form</h1>
        <p>(For Suppliers / Vendors who supply products to restaurants)</p>
      </header>

      {sections.map((section) => (
        <section className="survey-section" key={section.title}>
          <h2 className="section-title">{section.title}</h2>
          {section.fields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              formData={formData}
              onChange={handleChange}
              onDetailChange={handleDetailChange}
            />
          ))}
        </section>
      ))}

      {status.state === "error" && <p className="status status-error">{status.message}</p>}
      {status.state === "success" && <p className="status status-success">{status.message}</p>}

      <button type="submit" className="submit-btn" disabled={status.state === "submitting"}>
        {status.state === "submitting" ? "Submitting..." : "Submit Survey"}
      </button>
    </form>
  );
}
