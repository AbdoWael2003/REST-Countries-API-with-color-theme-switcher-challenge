$(document).ready(() => {
    
    // 1. Extract the country name from the URL
    // e.g. "?country=Germany" -> "Germany"
    const params = new URLSearchParams(window.location.search);
    const countryName = params.get('country');
    const is_visited = params.get('visited');

    // console.log("Attempting to load detail page for:", countryName);
    // console.log("current URL = ", window.location.href)
    if(is_visited == 'false')
    {
        stack_of_countries = JSON.parse(localStorage.getItem('stack_of_countries'))
        stack_of_countries.push(window.location.href.replace('&visited=false', '&visited=true'))
        localStorage.setItem('stack_of_countries', JSON.stringify(stack_of_countries))
    }

    const is_dark = localStorage.getItem('isDarkTheme')
    $('.country-map').attr('src',`map.html?country=${countryName}&is_dark=${is_dark}`)

    countries = JSON.parse(localStorage.getItem('all_countries'))
    
    index = params.get('index')

    // console.log(index)
    current_country = countries[index]

    // console.log(current_country)

    current_country = new RestCountry(current_country)

    $('#detail-name').text(current_country.name)
    $('#detail-native-name').text(current_country.name)
    $('#detail-population').text(current_country.population.toLocaleString())
    $('#detail-region').text(current_country.region)
    $('#detail-sub-region').text(current_country.subRegion)
    $('#detail-capital').text(current_country.capital)
    $('#detail-tld').text(current_country.tld)
    $('#detail-currencies').text(current_country.currencies)
    $('#detail-languages').text(current_country.languages)
    $('#detail-flag-img').attr('src', current_country.flagUrl)
    
    current_country.borders.forEach(border => {
        const stored_cca3_map = JSON.parse(localStorage.getItem('cca3_map'));
        const cca3_map = new Map(stored_cca3_map);

        // console.log(cca3_map)
        // console.log(border)
        // console.log(typeof border)
        country = cca3_map.get(border)
        // console.log(country)
        country_name = country.name
        country_index = country.index

        $('#detail-borders').append(`<a href="detail.html?country=${country_name}&index=${country_index}&visited=false" class="border-btn">${border}</a>`)
    })

    // console.log(current_country)
    if (!countryName) {
        // If someone navigated to detail.html without a query param, bounce them back home
        window.location.href = 'index.html';
        return;
    }


    // --- YOUR TURN --- //
    // 2. You now know the country is stored in the `countryName` variable.
    // How will you get the data to populate the HTML fields?
    // 
    // Option A: Fetch it from the API again...
    // const request = new XMLHttpRequest();
    // request.open('GET', `https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
    // ...
    //
    // Option B: Retrieve it from sessionStorage if you saved it over in index.html!
});

function back() {
    
    stack_of_countries = JSON.parse(localStorage.getItem('stack_of_countries'))
    stack_of_countries.pop()
    if(stack_of_countries.length === 0)
    {
        window.location.href = 'index.html'
    }
    else {
        window.location.href = stack_of_countries[stack_of_countries.length - 1]
    }
    localStorage.setItem('stack_of_countries', JSON.stringify(stack_of_countries))
}