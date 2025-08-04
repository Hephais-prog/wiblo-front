export default function formDataToJson(formData: FormData): Record<string, any> {
  const json: Record<string, any> = {};

  for (const [key, value] of formData.entries()) {
    if (key in json) {
      // Gère les valeurs multiples (checkbox, multi-select, etc.)
      json[key] = Array.isArray(json[key])
        ? [...json[key], value]
        : [json[key], value];
    } else {
      json[key] = value;
    }
  }

  return json;
}