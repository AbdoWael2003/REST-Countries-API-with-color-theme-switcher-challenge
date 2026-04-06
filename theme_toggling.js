// Using jQuery to select the button
const $themeToggleBtn = $('#theme-toggle');

// Check initial state from LocalStorage OR OS preference
const getPreferredTheme = () => {
    // Has the user explicitly chosen a theme before?
    const savedTheme = localStorage.getItem('isDarkTheme');
    
    if (savedTheme !== null) {
        // LocalStorage stores strings, so convert 'true' to boolean true
        return savedTheme === 'true'; 
    }
    
    // If no explicit choice, check system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};

// Apply and save the theme
const setTheme = (isDark) => {
    const $textSpan = $themeToggleBtn.find('.text');
    const $icon = $themeToggleBtn.find('.icon');
    
    if (isDark) {
        $('html').attr('data-theme', 'dark');
        $textSpan.text('Light Mode');
        $icon.css('background-image', 'url("icons/white-moon.png")');
    } else {
        $('html').removeAttr('data-theme');
        $textSpan.text('Dark Mode');
        $icon.css('background-image', 'url("icons/dark-moon.png")');
    }
    
    // Save boolean to localStorage for future visits
    localStorage.setItem('isDarkTheme', isDark);
};

// --- Initialization --- //
let isDarkTheme = getPreferredTheme();
setTheme(isDarkTheme);

// --- Event Listeners --- //
$themeToggleBtn.on('click', () => {
    isDarkTheme = !isDarkTheme;
    setTheme(isDarkTheme);
});
