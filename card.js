const createCountryCardHTML = (countryData, index) => {
    // Ensure we are working with an instance of our class
    if (!(countryData instanceof CountryCardData)) {
        console.warn("Expected countryData to be an instance of CountryCardData");
    }

    return `
    <article class="country-card">
        <div class="flag-container">
            <img src="${countryData.flagUrl}" alt="Flag of ${countryData.name}">
        </div>
        <div class="card-content">
            <h2 class="country-name">
                <a href="detail.html?country=${countryData.name}&index=${index}&visited=false" class="card-link">${countryData.name}</a>
            </h2>
            <p><strong>Population:</strong> ${countryData.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${countryData.region}</p>
            <p><strong>Capital:</strong> ${countryData.capital}</p>
            <button class="map-link" onclick="openMap('${countryData.name}')"></button>
        </div>
    </article>
    `;
};

// --- Example Usage ---

// 1. Create a clean instance of our data model
const germanyData = new CountryCardData({
    flagUrl: "https://flagcdn.com/w320/de.png",
    name: "Germany",
    population: 81770900,
    region: "Europe",
    capital: "Berlin"
});

// 2. Generate the HTML
// console.log(createCountryCardHTML(germanyData));

// Usage: container.innerHTML += createCountryCardHTML(germanyData);

