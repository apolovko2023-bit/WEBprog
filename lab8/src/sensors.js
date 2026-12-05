"use strict";
// Відображення: приймає масив Sensor[] і створює картки
function renderSensors(sensors) {
    const container = document.querySelector("#sensors");
    if (!container) {
        return;
    }
    container.innerHTML = "";
    sensors.forEach((sensor) => {
        const card = document.createElement("div");
        card.className = `sensor-card sensor-card--${sensor.status}`;
        card.innerHTML = `
      <h3>${sensor.name}</h3>
      <p>Район: ${sensor.district}</p>
      <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
      <p>Статус: ${sensor.status}</p>
    `;
        container.appendChild(card);
    });
}
// Завантаження: fetch → перевірка → JSON → Sensor[] → renderSensors
async function loadSensors() {
    try {
        const response = await fetch("https://6b13486cfcefbeb981f3d334.mockapi.io/api/v1/sensors");
        if (!response.ok) {
            throw new Error("Не вдалося завантажити сенсори");
        }
        const sensors = await response.json();
        renderSensors(sensors);
    }
    catch (error) {
        console.error("Помилка:", error);
    }
}
loadSensors();
