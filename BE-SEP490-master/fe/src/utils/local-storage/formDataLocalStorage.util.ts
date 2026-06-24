import { LOCAL_STORAGE_KEYS } from "../../data/config/local-storage-keys";

const FORM_DATA_KEY = LOCAL_STORAGE_KEYS.FORM_DATA;

// Get a specific form's data
export function getFormData(formKey: string) {
  const raw = localStorage.getItem(FORM_DATA_KEY);
  if (!raw) return undefined;

  try {
    const parsed = JSON.parse(raw);
    return parsed[formKey];
  } catch {
    return undefined;
  }
}

// Set or update a specific form's data
export function setFormData(formKey: string, value: any) {
  const raw = localStorage.getItem(FORM_DATA_KEY);
  let data: Record<string, any> = {};
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = {};
  }

  data[formKey] = value;
  localStorage.setItem(FORM_DATA_KEY, JSON.stringify(data));
}

export function clearFormData(formKey: string) {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.FORM_DATA);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    delete parsed[formKey];
    localStorage.setItem(LOCAL_STORAGE_KEYS.FORM_DATA, JSON.stringify(parsed));
  } catch {}
}

// Clear all forms stored in formData
export function clearAllForms() {
  localStorage.removeItem(FORM_DATA_KEY);
}
