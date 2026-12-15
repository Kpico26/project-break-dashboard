function padTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function formatDate(date) {
  const day = padTwoDigits(date.getDate());
  const month = padTwoDigits(date.getMonth() + 1);
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function getTimeMessage(horas, minutos) {
  const totalMinutes = horas * 60 + minutos;
  if (totalMinutes >= 1 && totalMinutes <= 7 * 60) {
    return "¡Es hora de descansar apaga y sigue mañana!";
  }
  if (totalMinutes <= 12 * 60) {
    return "¡Buenos dias, desayuna fuerte y a darle al codigo!";
  }
  if (totalMinutes <= 14 * 60) {
    return "¡Echa un rato mas pero no olvides comer!";
  }
  if (totalMinutes <= 16 * 60) {
    return "¡Espero que hayas comido!";
  }
  if (totalMinutes <= 18 * 60) {
    return "¡Buenas tardes, no te rindas!";
  }
  if (totalMinutes <= 22 * 60) {
    return "¡Esto ya son horas extras, piensa en parar pronto!";
  }

  return "¡Hora de irse a casa!";
}

function updateClock() {
  const timeElement = document.getElementById("time");
  const dateElement = document.getElementById("date");
  const messageElement = document.getElementById("message");

  if (!timeElement || !dateElement) {
    return false;
  }

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  timeElement.textContent = `${padTwoDigits(hours)}:${padTwoDigits(minutes)}:${padTwoDigits(seconds)}`;
  dateElement.textContent = formatDate(now);
  if (messageElement) {
    messageElement.textContent = getTimeMessage(hours, minutes);
  }
  return true;
}

if (updateClock()) {
  console.log("[clock] Clock initialized; updating every second.");
  setInterval(updateClock, 1000);
} else {
  console.warn("[clock] Initialization skipped: clock elements not found.");
}
