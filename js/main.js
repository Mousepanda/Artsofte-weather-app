import { validateCoordinates } from './validation.js';
import { fetchWeatherData } from './api.js';
import { createWidgetElement, showErrors, clearErrors } from './ui.js';
import { updateMap } from './map.js';

const form = document.getElementById('weather-form');
const widgetsContainer = document.getElementById('widgets-container');

const state = {
    widgetsCount: 0
};

form.addEventListener('submit', handleFormSubmit);

async function handleFormSubmit(event) {
    event.preventDefault();
    clearErrors();

    const lat = document.getElementById('latitude').value;
    const lon = document.getElementById('longitude').value;

    const validation = validateCoordinates(lat, lon);

    if (!validation.isValid) {
        showErrors(validation.errors);
        return;
    }

    await processWeatherData(lat, lon);
}

async function processWeatherData(lat, lon) {
    try {
        const data = await fetchWeatherData(lat, lon);
        addWidget(data, lat, lon);
        updateMap(lat, lon);
    } catch (error) {
        alert('Failed to load weather data. Please try again.');
    }
}

function addWidget(data, lat, lon) {
    const widget = createWidgetElement(data, lat, lon, () => {
        state.widgetsCount--;
    });

    widgetsContainer.insertBefore(widget, widgetsContainer.firstChild);
    state.widgetsCount++;
}

