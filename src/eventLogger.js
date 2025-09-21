export const logEvent = async (eventType, details) => {
  try {
    await fetch("http://localhost:5000/log-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType, details }),
    });
  } catch (err) {
    console.error("Failed to log event:", err);
  }
};
