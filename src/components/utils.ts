export function formatMonth(dateString: string) {
  if (!dateString) return "";
  const [year, month] = dateString.split("-");
  return `${year}-${month}`;
}
