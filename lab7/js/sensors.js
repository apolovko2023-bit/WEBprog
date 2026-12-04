// Endpoint MockAPI (ресурс sensors)
const API_URL = "https://6b13486cfcefbeb981f3d334.mockapi.io/api/v1/sensors";

const container = document.querySelector("#sensors-list");

// Відповідає лише за отримання даних із API
async function loadSensors() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const sensors = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error("Не вдалося завантажити сенсори:", error);
    container.innerHTML = "<p>Не вдалося завантажити дані.</p>";
  }
}

// Відповідає лише за відображення, fetch() тут немає
function renderSensors(sensors) {
  container.innerHTML = "";

  sensors.forEach((sensor) => {
    const card = document.createElement("article");
    card.classList.add("sensor-card");
    card.classList.add(`sensor-card--${sensor.status}`);

    card.innerHTML = `
      <h3>${sensor.name}</h3>
      <p>Район: ${sensor.district}</p>
      <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
      <p>Статус: ${sensor.status}</p>
    `;

    container.append(card);
  });
}

loadSensors();