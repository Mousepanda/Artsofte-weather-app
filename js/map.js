export function updateMap(lat, lon) {
    const container = document.getElementById('map-section');
    const mapDiv = document.getElementById('map');

    if (container.classList.contains('hidden')) {
        container.classList.remove('hidden');
    }

    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);

    const offset = 0.1;
    const minLon = lonNum - offset;
    const maxLon = lonNum + offset;
    const minLat = latNum - offset;
    const maxLat = latNum + offset;

    const bbox = `${minLon},${minLat},${maxLon},${maxLat}`;
    const marker = `${latNum},${lonNum}`;

    const iframeSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;

    mapDiv.innerHTML = `
        <iframe
            width="100%"
            height="100%"
            frameborder="0"
            scrolling="no"
            marginheight="0"
            marginwidth="0"
            src="${iframeSrc}"
            style="border: none; display: block;"
            title="Location Map"
        ></iframe>
        <div style="text-align: right; font-size: small; margin-top: 4px;">
            <a href="https://www.openstreetmap.org/?mlat=${latNum}&mlon=${lonNum}#map=12/${latNum}/${lonNum}" target="_blank" style="color: #666; text-decoration: none;">
                Посмотреть более крупную карту
            </a>
        </div>
    `;
}
