

// === SORT BUTTON STATE HANDLING ===
function updateSortSelectedClass() {
    const sortOptions = document.querySelectorAll('.filter-group.sort-group .filter-option');
    sortOptions.forEach(option => {
        const input = option.querySelector('input[type="radio"]');
        if (input && input.checked) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}
// ===================================
// RECIPE LIBRARY JAVASCRIPT - WEEK 5
// Focus: Functions, Conditionals, DOM Manipulation
// ===================================

// 📚 LEARNING POINT: Variables and DOM Selection
// We use const because these elements won't change
const findRecipeBtn = document.getElementById('find-recipe-btn');
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const recipeContainer = document.getElementById('recipe-container');
const messageDisplay = document.getElementById('message-display');

// 📚 LEARNING POINT: Object to store recipe suggestions
// This prepares us for Week 6 when we'll work with real recipe objects
const recipeSuggestions = {
    // Diet-based suggestions
    'vegan': {
        title: 'Vegan Buddha Bowl',
        description: 'A colorful and nutritious bowl packed with quinoa, roasted vegetables, and tahini dressing.',
        time: '25 min',
        difficulty: 'Easy'
    },
    'vegetarian': {
        title: 'Vegetarian Pasta Primavera',
        description: 'Fresh pasta with seasonal vegetables in a light herb and olive oil sauce.',
        time: '20 min',
        difficulty: 'Easy'
    },
    'gluten-free': {
        title: 'Gluten-Free Chicken Stir-Fry',
        description: 'Tender chicken with crisp vegetables in a savory gluten-free sauce over rice.',
        time: '18 min',
        difficulty: 'Medium'
    },
    'dairy-free': {
        title: 'Dairy-Free Coconut Curry',
        description: 'Rich and creamy coconut curry with vegetables and your choice of protein.',
        time: '30 min',
        difficulty: 'Medium'
    },
    
    // Cuisine-based suggestions
    'mediterranean': {
        title: 'Mediterranean Quinoa Salad',
        description: 'Fresh quinoa salad with olives, tomatoes, cucumber, and feta cheese.',
        time: '15 min',
        difficulty: 'Easy'
    },
    'middle-eastern': {
        title: 'Middle Eastern Hummus Bowl',
        description: 'Creamy homemade hummus with warm pita, vegetables, and olive oil drizzle.',
        time: '10 min',
        difficulty: 'Easy'
    },
    'asian': {
        title: 'Asian Lettuce Wraps',
        description: 'Light and flavorful lettuce wraps with seasoned ground chicken and fresh herbs.',
        time: '22 min',
        difficulty: 'Easy'
    },
    'italian': {
        title: 'Classic Margherita Pizza',
        description: 'Traditional Italian pizza with fresh mozzarella, basil, and tomato sauce.',
        time: '35 min',
        difficulty: 'Medium'
    },
    'mexican': {
        title: 'Mexican Street Tacos',
        description: 'Authentic street-style tacos with cilantro, onion, and your favorite protein.',
        time: '20 min',
        difficulty: 'Easy'
    },
    
    // Time-based suggestions
    'under-15': {
        title: 'Quick Avocado Toast',
        description: 'Perfectly ripe avocado on toasted bread with a sprinkle of salt and lime.',
        time: '5 min',
        difficulty: 'Easy'
    },
    '15-30': {
        title: 'One-Pan Salmon Dinner',
        description: 'Baked salmon with roasted vegetables all cooked on one pan for easy cleanup.',
        time: '25 min',
        difficulty: 'Easy'
    },
    '30-60': {
        title: 'Homemade Beef Stew',
        description: 'Hearty beef stew with tender vegetables simmered in rich broth.',
        time: '45 min',
        difficulty: 'Medium'
    },
    'over-60': {
        title: 'Slow-Cooked Pulled Pork',
        description: 'Tender, flavorful pulled pork that falls apart with a fork.',
        time: '4 hours',
        difficulty: 'Easy'
    },
    
    // Ingredient count suggestions
    'under-5': {
        title: '3-Ingredient Pancakes',
        description: 'Fluffy pancakes made with just bananas, eggs, and oats.',
        time: '10 min',
        difficulty: 'Easy'
    },
    '6-10': {
        title: 'Simple Chicken Stir-Fry',
        description: 'Quick and healthy stir-fry with chicken, vegetables, and basic seasonings.',
        time: '20 min',
        difficulty: 'Easy'
    },
    '11-15': {
        title: 'Gourmet Mushroom Risotto',
        description: 'Creamy risotto with mixed mushrooms and herbs for a restaurant-quality meal.',
        time: '40 min',
        difficulty: 'Hard'
    },
    'over-16': {
        title: 'Traditional Beef Bourguignon',
        description: 'Classic French dish with beef braised in red wine with herbs and vegetables.',
        time: '3 hours',
        difficulty: 'Hard'
    }
};

// 📚 LEARNING POINT: Functions
// Functions help us organize our code and make it reusable


/**
 * Gets the selected value from a dropdown or radio group
 * @param {string} name - The name attribute of the filter
 * @returns {string} The selected value or empty string if none selected
 */
function getSelectedFilter(name) {
    // For dropdowns (diet, cuisine, time, ingredients)
    const dropdown = document.querySelector(`select[name="${name}"]`);
    if (dropdown) {
        return dropdown.value;
    }
    // For radio buttons (sort)
    const selectedRadio = document.querySelector(`input[name="${name}"]:checked`);
    return selectedRadio ? selectedRadio.value : '';
}

/**
 * Gets all current filter selections
 * @returns {object} Object containing all filter values
 */
function getAllFilters() {
    // 📚 LEARNING POINT: Object creation and organization
    return {
        diet: getSelectedFilter('diet'),
        cuisine: getSelectedFilter('cuisine'),
        time: getSelectedFilter('time'),
        ingredients: getSelectedFilter('ingredients'),
        sort: getSelectedFilter('sort')
    };
}

/**
 * Determines which recipe to suggest based on filters
 * @param {object} filters - Object containing filter selections
 * @returns {object|null} Recipe suggestion object or null if no match
 */
function getRecipeSuggestion(filters) {
    // 📚 LEARNING POINT: Conditional logic with if/else statements
    // We check filters in order of specificity
    
    // First check diet preferences (most specific)
    if (filters.diet && recipeSuggestions[filters.diet]) {
        return recipeSuggestions[filters.diet];
    }
    
    // Then check cuisine type
    if (filters.cuisine && recipeSuggestions[filters.cuisine]) {
        return recipeSuggestions[filters.cuisine];
    }
    
    // Then check cooking time
    if (filters.time && recipeSuggestions[filters.time]) {
        return recipeSuggestions[filters.time];
    }
    
    // Finally check ingredient count
    if (filters.ingredients && recipeSuggestions[filters.ingredients]) {
        return recipeSuggestions[filters.ingredients];
    }
    
    // 📚 LEARNING POINT: Return null if no matches found
    return null;
}

/**
 * Creates HTML for a recipe card (Figma structure)
 * @param {object} recipe - Recipe object with title, description, time, difficulty, cuisine, ingredients
 * @returns {string} HTML string for the recipe card
 */
function createRecipeCardHTML(recipe) {
    // Figma-style: name at top, then filters, then ingredients
    return `
        <div class="recipe-card fade-in">
            <div class="recipe-image">
                <div class="placeholder-image">🍽️</div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <hr style="margin: 1rem 0; border: none; border-top: 1.5px solid #eee;" />
                <div class="recipe-meta" style="display: block; margin-bottom: 1rem;">
                    <div><b>Cuisine:</b> ${recipe.cuisine || '—'}</div>
                    <div><b>Time:</b> ${recipe.time || '—'}</div>
                </div>
                <hr style="margin: 1rem 0; border: none; border-top: 1.5px solid #eee;" />
                <div class="ingredients-block">
                    <div style="font-weight: bold; margin-bottom: 0.5rem;">Ingredients</div>
                    <div style="white-space: pre-line;">${recipe.ingredients || recipe.description || ''}</div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Displays a recipe card in the recipe container
 * @param {object} recipe - Recipe object to display
 */
function displayRecipe(recipe) {
    // 📚 LEARNING POINT: DOM manipulation
    // We're changing the content of the webpage
    recipeContainer.innerHTML = createRecipeCardHTML(recipe);
}

/**
 * Shows a message to the user
 * @param {string} message - Message to display
 * @param {string} type - Type of message ('success', 'error', or default)
 */
function showMessage(message, type = '') {
    // 📚 LEARNING POINT: DOM manipulation and CSS classes
    messageDisplay.textContent = message;
    messageDisplay.className = `message-display ${type}`;
}

/**
 * Clears all filter selections and resets the display
 */
function clearAllFilters() {
    // Clear dropdowns
    const allDropdowns = document.querySelectorAll('select');
    allDropdowns.forEach(dropdown => {
        dropdown.selectedIndex = 0;
    });
    // Clear radio buttons
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.checked = false;
    });
    // Reset sort selected class
    updateSortSelectedClass();
    // Reset display to initial state
    recipeContainer.innerHTML = `
        <div class="recipe-card placeholder-card">
            <div class="recipe-image">
                <div class="placeholder-image">🍽️</div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">Select your preferences above</h3>
                <p class="recipe-description">Choose your dietary preferences, cuisine type, cooking time, and sorting options to discover the perfect recipe for you!</p>
                <div class="recipe-meta">
                    <span class="recipe-time">⏱️ Time to cook</span>
                    <span class="recipe-difficulty">👨‍🍳 Easy</span>
                </div>
            </div>
        </div>
    `;
    showMessage('👋 Welcome! Use the filters above to find your perfect recipe.');
}

/**
 * Main function that handles finding and displaying a recipe
 */
function findRecipe() {
    // 📚 LEARNING POINT: Function calling other functions
    const filters = getAllFilters();
    
    // 📚 LEARNING POINT: Conditional logic to check if any filters are selected
    const hasAnyFilter = filters.diet || filters.cuisine || filters.time || filters.ingredients;
    
    if (!hasAnyFilter) {
        // 📚 LEARNING POINT: Early return pattern
        showMessage('Please select at least one filter to find a recipe.', 'error');
        return;
    }
    
    // Get recipe suggestion based on filters
    const recipe = getRecipeSuggestion(filters);
    
    if (recipe) {
        // 📚 LEARNING POINT: Conditional execution
        displayRecipe(recipe);
        
        // Create a personalized message based on selections
        let message = 'Perfect! ';
        if (filters.diet) message += `We found a ${filters.diet} recipe for you. `;
        if (filters.cuisine) message += `Enjoy this ${filters.cuisine} dish! `;
        if (filters.sort) message += `Sorted by ${filters.sort.replace('-', ' ')}.`;
        
        showMessage(message, 'success');
    } else {
        // 📚 LEARNING POINT: Fallback for when no specific match is found
        showMessage('No specific recipe found for your combination. Try adjusting your filters!', 'error');
    }
}

// 📚 LEARNING POINT: Event Listeners
// These let us respond when users click buttons

// When the "Find Recipe" button is clicked, run the findRecipe function
findRecipeBtn.addEventListener('click', findRecipe);

// When the "Clear Filters" button is clicked, run the clearAllFilters function
clearFiltersBtn.addEventListener('click', clearAllFilters);

// 📚 LEARNING POINT: Document ready
// This runs when the page finishes loading
document.addEventListener('DOMContentLoaded', function() {
    // Show initial welcome message
    showMessage('👋 Welcome! Use the filters above to find your perfect recipe.');

    // Add event listeners to dropdowns
    const allDropdowns = document.querySelectorAll('select');
    allDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', function() {
            const filters = getAllFilters();
            const hasAnyFilter = filters.diet || filters.cuisine || filters.time || filters.ingredients;
            if (hasAnyFilter) {
                showMessage('Great! Now click "Find My Recipe" to see your suggestion.', 'success');
            }
        });
    });
    // Add event listeners to radio buttons (sort)
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateSortSelectedClass();
            const filters = getAllFilters();
            const hasAnyFilter = filters.diet || filters.cuisine || filters.time || filters.ingredients;
            if (hasAnyFilter) {
                showMessage('Great! Now click "Find My Recipe" to see your suggestion.', 'success');
            }
        });
    });
    // Initial state for sort selected
    updateSortSelectedClass();
});
