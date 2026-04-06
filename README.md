# Frontend Mentor - REST Countries API with color theme switcher solution

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- See all countries from the API on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode *(optional)*

### Screenshot

![](./preview.jpg)

### Links

- Solution URL: https://github.com/AbdoWael2003/REST-Countries-API-with-color-theme-switcher-challenge
- Live Site URL: https://abdo-wael-2003.github.io/REST-Countries-API-with-color-theme-switcher-challenge/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript (Classes, async/await)
- [jQuery](https://jquery.com/) - For DOM manipulation
- [REST Countries API](https://restcountries.com/) 
- [Leaflet.js](https://leafletjs.com/) - For interactive maps

### What I learned  

Through this project, I deepened my understanding of fetching and manipulating data from external APIs using JavaScript and jQuery.

One of the significant techniques I utilized was combining legacy `XMLHttpRequest` with modern JavaScript features like `Promises` to create a working `async/await` workflow for robust data fetching. I also learned how to structure my application using object-oriented principles by modeling the API data into clean JavaScript class instances instead of relying directly on raw JSON:

```js
const rawData = JSON.parse(request.responseText);
countries = rawData.map(countryJson => new RestCountry(countryJson));
```

Additionally, I successfully implemented a persistent layout system with custom components like a customized dropdown filter and a color theme toggle that saves to the browser's Local Storage:

```js
// Filtering logic mapping class instances conditionally
if (region === 'All Regions' || countries[country_index].region === region) {
    $('#countries-grid').append(createCountryCardHTML(countryCardData, country_index));
}
```

A major piece of extra functionality added to this project was integrating **Leaflet.js** to display an interactive map for each country. I linked the application's dark mode state down into the map `iframe` via URL parameters. This allowed me to dynamically switch the map tiles (between MapTiler satellite maps or light street maps) ensuring the map fits the active theme seamlessly. Leveraging an external GeoJSON dataset, I drew polygon boundaries and successfully queried and highlighted the active country:

```js
// Highlighting the selected country from the GeoJSON layer
geojsonLayer.eachLayer(layer => {
    if (layer.feature.properties.name === countryName) {
        layer.setStyle({ fillColor: 'red', fillOpacity: 0.3 });
        map.fitBounds(layer.getBounds(), { padding: [150, 150] }); // Zoom to country
    }
});
```

### Continued development

In future projects, I would like to transition away from using `jQuery` and `XMLHttpRequest` entirely in favor of the more modern `fetch` API or modern tools like `axios`. In addition to this, diving deeper into reactive framework state management (such as React or Vue) to streamline how DOM elements update when application state (like filtered lists or color modes) changes.

### Useful resources

- [REST Countries API](https://restcountries.com/) - This is the core API used to retrieve all the country data and boundaries.
- [MDN Web Docs: Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) - Useful for understanding how to wrap asynchronous XMLHttpRequests in Promises.
- [Frontend Mentor Community](https://www.frontendmentor.io/community) - The community discussions helped provide different perspectives on CSS layout choices and JavaScript architecture.
- [Leaflet.js](https://leafletjs.com/) - For interactive maps
- [GeoJSON](https://geojson.org/) - For country boundaries

## Author

- Frontend Mentor - [@AbdoWael2003](https://www.frontendmentor.io/profile/AbdoWael2003)
