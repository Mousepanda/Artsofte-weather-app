function getWeatherInfo(code) {
    if (code === 0) return { text: 'Ясно', class: 'sunny' };
    if (code >= 1 && code <= 3) return { text: 'Облачно', class: 'cloudy' };
    if (code >= 51 && code <= 67) return { text: 'Дождь', class: 'rainy' };
    if (code >= 71) return { text: 'Снег', class: 'rainy' };
    return { text: 'Пасмурно', class: 'cloudy' };
}


export function createWidgetElement(data, lat, lon, onDelete) {
    const current = data.current;
    const weather = getWeatherInfo(current.weather_code);

	const formattedTime = new Date(current.time).toLocaleTimeString('ru-RU', {
		timeZone: data.timezone,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
	});

    const widget = document.createElement('div');

    widget.className = `weather-card ${weather.class}`;
    widget.innerHTML = `
        <div class="card-header">
            <span class="location-title">${lat}, ${lon}</span>
            <button class="remove-btn" aria-label="Remove">×</button>
        </div>
        <div class="temp-main">${current.temperature_2m}${data.current_units.temperature_2m}</div>
        <div class="weather-details">
            <div class="detail-item">Status: ${weather.text}</div>
            <div class="detail-item">Wind: ${current.wind_speed_10m} km/h</div>
            <div class="detail-item">Hum: ${current.relative_humidity_2m}%</div>
            <div class="detail-item">Time: ${formattedTime}</div>
        </div>
    `;

    const btn = widget.querySelector('.remove-btn');
    btn.addEventListener('click', () => {
        widget.remove();
        onDelete();
    });

    return widget;
}

export function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('input').forEach(el => el.classList.remove('invalid'));
}

export function showErrors(errors) {
    if (errors.lat) {
        document.getElementById('error-latitude').textContent = errors.lat;
        document.getElementById('latitude').classList.add('invalid');
    }
    if (errors.lon) {
        document.getElementById('error-longitude').textContent = errors.lon;
        document.getElementById('longitude').classList.add('invalid');
    }
}
