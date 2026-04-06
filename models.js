/**
 * A data model class to wrap the REST Countries API JSON response.
 * This acts as a translator: it takes the messy, deeply nested JSON
 * and exposes flat, predictable properties that are easy to use in UI templates.
 */
class RestCountry {
    constructor(apiData) {
        // Flags
        this.flagUrl = apiData.flags?.png || '';
        this.flagAlt = apiData.flags?.alt || `Flag of ${this.name}`;
        
        // Name
        this.name = apiData.name?.common || 'Unknown';
        this.officialName = apiData.name?.official || '';
        
        // Simple strings/arrays
        this.region = apiData.region || 'N/A';
        // Capital is an array in the API, we grab the first one if it exists
        this.capital = apiData.capital && apiData.capital.length > 0 ? apiData.capital[0] : 'N/A';
        this.continents = apiData.continents || [];
        this.subRegion = apiData.subregion || 'N/A';
        // Nested Objects to Arrays mapping
        this.languages = apiData.languages ? Object.values(apiData.languages) : [];
        this.currencies = apiData.currencies ? Object.values(apiData.currencies).map(c => c.name) : [];
        this.borders = apiData.borders || [];
        this.population = apiData.population || 0;
        this.tld = apiData.tld || 'N/A';
    }
}

/**
 * Class representing the data specifically stripped down 
 * and required for rendering a country card on the homepage.
 */
class CountryCardData {
    constructor({ flagUrl, name, population, region, capital }) {
        this.flagUrl = flagUrl;
        this.name = name;
        this.population = population;
        this.region = region;
        this.capital = capital;
    }
}
