const map = L.map("map").setView([20, 0], 2);

function getColor(count) {
    if (count >= 3) return "rgb(101, 125, 77)";   // el más oscuro
    if (count >= 2) return "rgb(117, 144, 91)";
    if (count >= 1) return "rgb(185, 210, 161)";   // el más claro
    return "rgb(220, 220, 220)";                   // no leído (tu gris)
}

async function drawMap() {

    const books = await getBooks();
    
    const counts = {};

    books.forEach(book => {
    const code = book.countryCode;
    counts[code] = (counts[code] || 0) + 1;
    });

    console.log(counts);

    
    const response = await fetch("countries.geo.json");
    const countries = await response.json();

    L.geoJSON(countries, {
        style: feature => {
        const count = counts[feature.id] || 0;
        return {
        fillColor: getColor(count),
        fillOpacity: 1,
        color: "white",
        weight: 1
        };
        }
    }).addTo(map);

}

drawMap();