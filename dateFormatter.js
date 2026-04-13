function dateFormatter(dateString) {
  const date = new Date(dateString * 1000);
  const dateWithMonthDayYear = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return dateWithMonthDayYear;
}

export default dateFormatter;
