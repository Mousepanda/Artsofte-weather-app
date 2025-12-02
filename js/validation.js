export function validateCoordinates(lat, lon) {
    const errors = { lat: '', lon: '' };
    let isValid = true;

    if (!lat || isNaN(lat) || lat < -90 || lat > 90) {
        errors.lat = 'Широта должна быть от -90 до 90';
        isValid = false;
    }

    if (!lon || isNaN(lon) || lon < -180 || lon > 180) {
        errors.lon = 'Долгота должна быть от -180 до 180';
        isValid = false;
    }

    return { isValid, errors };
}

