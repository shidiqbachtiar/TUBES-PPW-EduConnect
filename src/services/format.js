const dayFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

export function formatDate(value) {
  return value ? dayFormat.format(new Date(value)) : "—";
}

export function submissionStatus(submission) {
  if (!submission) return "Belum dikumpulkan";
  return submission.grade === null ? "Dikumpulkan" : "Dinilai";
}

export function matchesSearch(value, search) {
  return value.toLowerCase().includes(search.trim().toLowerCase());
}
