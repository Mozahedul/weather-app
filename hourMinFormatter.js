function hourMinuteFormatter(dateString) {
  const data = new Date(dateString * 1000);
  const hourMinute = data.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return hourMinute;
}

export default hourMinuteFormatter;
