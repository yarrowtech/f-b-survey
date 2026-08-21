const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function submitSurvey(formData) {
  const res = await fetch(`${API_BASE}/surveys`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Submission failed");
  }
  return data.data;
}
