const safeNumber = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === "N/A" ||
    value === ""
  ) {
    return null;
  }
  const num = Number(value);
  return isNaN(num) ? null : num;
};

module.exports = safeNumber;
