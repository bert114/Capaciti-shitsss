function getFormattedDate() {
  return new Date().toISOString().split("T")[0];
}

export { getFormattedDate };
