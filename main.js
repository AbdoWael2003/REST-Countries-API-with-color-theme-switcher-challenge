var countries = [];

function removeCountries() {
    document.querySelectorAll('.country-card').forEach(element => {
        element.remove();
    });
}

// function loadCountries(region='All Regions')
// {
//     removeCountries();

//     // Note: Have you considered using fetch() instead of XMLHttpRequest?
//     const request = new XMLHttpRequest();
//     // Hint: Consider appending 'population' to your fields list so you can show it on the card!
//     request.open('GET', 'https://restcountries.com/v3.1/all?fields=name,capital,currencies,subregion,region,languages,flags,population,tld,borders');
//     request.send();

//     request.onload = () => {
//         const rawData = JSON.parse(request.responseText);
//         localStorage.setItem('all_countries', JSON.stringify(rawData));

//         // Map the raw JSON objects into neat RestCountry instances
//         countries = rawData.map(countryJson => new RestCountry(countryJson));
        
//         for(country_index in countries) {
//             const countryCardData = new CountryCardData({
//                 flagUrl: countries[country_index].flagUrl,
//                 name: countries[country_index].name,
//                 population: countries[country_index].population,
//                 region: countries[country_index].region,
//                 capital: countries[country_index].capital
//             });
            
//             // Region Filter
//             if (region === 'All Regions' || countries[country_index].region === region) {
//                 $('#countries-grid').append(createCountryCardHTML(countryCardData, country_index));
//             }
//             // add more Filters ...
//         }

//         // Testing the first one
//         // console.log("Raw API Object:", rawData[0]);
//         // console.log("Clean Class Instance:", countries[0]);
//     };
// }

let current_request = null;

function loadCountries(region = 'All Regions') {
    return new Promise((resolve, reject) => {

        if (current_request) {
            current_request.abort();
        }

        removeCountries();

        const request = new XMLHttpRequest();
        current_request = request
        request.open('GET', 'https://restcountries.com/v3.1/all?fields=name,capital,currencies,subregion,region,languages,flags,population,tld,borders');
        request.send();

        request.onload = () => {
            
            current_request = null;

            const rawData = JSON.parse(request.responseText);
            localStorage.setItem('all_countries', JSON.stringify(rawData));

            countries = rawData.map(countryJson => new RestCountry(countryJson));
            
            for (country_index in countries) {
                const countryCardData = new CountryCardData({
                    flagUrl: countries[country_index].flagUrl,
                    name: countries[country_index].name,
                    population: countries[country_index].population,
                    region: countries[country_index].region,
                    capital: countries[country_index].capital
                });

                if (region === 'All Regions' || countries[country_index].region === region) {
                    $('#countries-grid').append(createCountryCardHTML(countryCardData, country_index));
                }
            }

            resolve(); // ✅ THIS is what makes await work
        };

        request.onerror = () => reject("Request failed");
    });
}



const cca3_map = new Map();
window.onload = () => {
    localStorage.setItem('region', 'All Regions');
    localStorage.setItem('stack_of_countries', '[]')

    loadCountries();

    request = new XMLHttpRequest()
    request.open('GET', 'https://restcountries.com/v3.1/all?fields=name,cca3');
    request.send();

    request.onload = () => {
        const rawData = JSON.parse(request.responseText);
        // console.log(rawData)
        for (country_index in rawData) {
            cca3_map.set(rawData[country_index].cca3, {index: country_index, name: rawData[country_index].name.common});
        }
        localStorage.setItem('cca3_map', JSON.stringify([...cca3_map]));
    }
};


// $(document).on('click', 'a.card-link', function(e) {
//     const countryName = $(this).text();
//     console.log(countryName);
// });

$('.filter-box > button').on('click', function(e) {

    if ($('.dropdown-popup-menu').hasClass('inactive')) {
        $('.dropdown-popup-menu').removeClass('inactive');
        $('.dropdown-popup-menu').addClass('active');
    } else {
        $('.dropdown-popup-menu').removeClass('active');
        $('.dropdown-popup-menu').addClass('inactive');
    }
});

$('.filter-box > .dropdown-popup-menu > li').on('click', function(e) {
    const region = $(this).text();
    localStorage.setItem('region', region);

    search_text = $('.search-box > input').val();
    searchCountries(search_text);
    $('.filter-box > button').text(region); 
    
    $('.dropdown-popup-menu').removeClass('active');
    $('.dropdown-popup-menu').addClass('inactive');
});


let timeout;

function handleInput(el) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
        searchCountries(el.value);
    }, 500);
}

async function searchCountries(search_query) {
 
    // console.log(search_query);
    region = localStorage.getItem('region');
    // console.log(region);

    $('.loading').css('display', 'flex');
    await loadCountries(region);
    $('.loading').css('display', 'none');

    if(search_query === '') {
        $('.no-results').css('display', 'none');
        return;
    }

    search_query = search_query.toLowerCase();

    document.querySelectorAll('.country-card').forEach(element => {
        country_name = element.querySelector('a').textContent
        // console.log(country_name)
        if (country_name.toLowerCase().includes(search_query)) {
            return;
        }
        element.remove();
    });

    if(document.querySelectorAll('.country-card').length === 0) {
        $('.no-results').css('display', 'block');
    }
    else {
        $('.no-results').css('display', 'none');
    }
} 

function closeMap() {
    $('.map').css('display', 'none');
}
function openMap(countryName) {

    $('.map').css('display', 'block');
    is_dark = localStorage.getItem('isDarkTheme');

    $('.map > iframe').attr('src', `map.html?country=${countryName}&is_dark=${is_dark}`);
}