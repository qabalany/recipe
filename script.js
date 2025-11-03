
// ===============================================
// RECIPE LIBRARY - API-ONLY MODE
// ===============================================
// NOTE: Mock data has been commented out - application now fetches
// recipes exclusively from Spoonacular API with caching fallback

// ===============================================
// SECTION 1: UI STATE MANAGEMENT & SIMPLE PARALLAX
// ===============================================
// Handles the visual state of UI elements such as sort buttons,
// filter selections, user feedback messages, and simple parallax

// Enhanced parallax effect with smooth auto-scroll support
let isAutoScrolling = false;
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    // More dramatic parallax effect when scrolling
    document.documentElement.style.setProperty('--scroll', `${scrolled * 0.7}px`);
}, { passive: true });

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


// ===============================================
// SECTION 2: DATA LAYER & API INTEGRATION
// ===============================================

// Week 7: API Configuration
const API_CONFIG = {
    BASE_URL: 'https://api.spoonacular.com',
    //API_KEY: '5607f37e52ff4b879d8f5006edbca556', // Add  Spoonacular API key here
    ENDPOINTS: {
        RANDOM: '/recipes/random'
    }
};

// Week 7: Global state for recipes (will be populated from API)
let recipes = [];
let allRecipes = []; // Store all fetched recipes for filtering
let displayedRecipes = []; // Currently displayed recipes
let recipesPerPage = 15; // Number of recipes to show per "page"
let currentPage = 0; // Current page index for infinite scroll

// Favorites functionality
let favoriteRecipes = getFavoriteRecipes(); // Load from localStorage
let isShowingFavorites = false; // Track if currently showing favorites view

// Week 6: Fallback mock data (commented out - using API only)
/*
const mockRecipes = [
  {
    id: 1,
    title: "Vegan Lentil Soup",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    readyInMinutes: 30,
    servings: 4,
    sourceUrl: "https://example.com/vegan-lentil-soup",
    diets: ["vegan"],
    cuisine: "Mediterranean",
    ingredients: [
      "red lentils",
      "carrots",
      "onion",
      "garlic",
      "tomato paste",
      "cumin",
      "paprika",
      "vegetable broth",
      "olive oil",
      "salt"
    ],
    pricePerServing: 2.5,
    popularity: 85
  },
  {
    id: 2,
    title: "Vegetarian Pesto Pasta",
    image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=400&h=300&fit=crop",
    readyInMinutes: 25,
    servings: 2,
    sourceUrl: "https://example.com/vegetarian-pesto-pasta",
    diets: ["vegetarian"],
    cuisine: "Italian",
    ingredients: [
      "pasta",
      "basil",
      "parmesan cheese",
      "garlic",
      "pine nuts",
      "olive oil",
      "salt",
      "black pepper"
    ],
    pricePerServing: 3.0,
    popularity: 92
  },
  {
    id: 3,
    title: "Gluten-Free Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    readyInMinutes: 20,
    servings: 3,
    sourceUrl: "https://example.com/gluten-free-chicken-stir-fry",
    diets: ["gluten-free"],
    cuisine: "Asian",
    ingredients: [
      "chicken breast",
      "broccoli",
      "bell pepper",
      "carrot",
      "soy sauce (gluten-free)",
      "ginger",
      "garlic",
      "sesame oil",
      "cornstarch",
      "green onion",
      "sesame seeds",
      "rice"
    ],
    pricePerServing: 4.0,
    popularity: 78
  },
  {
    id: 4,
    title: "Dairy-Free Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop",
    readyInMinutes: 15,
    servings: 2,
    sourceUrl: "https://example.com/dairy-free-tacos",
    diets: ["dairy-free"],
    cuisine: "Mexican",
    ingredients: [
      "corn tortillas",
      "ground beef",
      "taco seasoning",
      "lettuce",
      "tomato",
      "avocado"
    ],
    pricePerServing: 2.8,
    popularity: 88
  },
  {
    id: 5,
    title: "Middle Eastern Hummus",
    image: "https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=400&h=300&fit=crop",
    readyInMinutes: 10,
    servings: 4,
    sourceUrl: "https://example.com/middle-eastern-hummus",
    diets: ["vegan", "gluten-free"],
    cuisine: "Middle Eastern",
    ingredients: [
      "chickpeas",
      "tahini",
      "garlic",
      "lemon juice",
      "olive oil"
    ],
    pricePerServing: 1.5,
    popularity: 95
  },
  {
    id: 6,
    title: "Quick Avocado Toast",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
    readyInMinutes: 5,
    servings: 1,
    sourceUrl: "https://example.com/quick-avocado-toast",
    diets: ["vegan"],
    cuisine: "Mediterranean",
    ingredients: [
      "bread",
      "avocado",
      "lemon juice",
      "salt"
    ],
    pricePerServing: 2.0,
    popularity: 90
  },
  {
    id: 7,
    title: "Beef Stew",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
    readyInMinutes: 90,
    servings: 5,
    sourceUrl: "https://example.com/beef-stew",
    diets: [],
    cuisine: "European",
    ingredients: [
      "beef chunks",
      "potatoes",
      "carrots",
      "onion",
      "garlic",
      "tomato paste",
      "beef broth",
      "red wine",
      "bay leaves",
      "thyme",
      "salt",
      "black pepper",
      "butter",
      "flour",
      "celery",
      "mushrooms"
    ],
    pricePerServing: 5.5,
    popularity: 80
  },
  {
    id: 8,
    title: "Thai Green Curry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
    readyInMinutes: 35,
    servings: 4,
    sourceUrl: "https://example.com/thai-green-curry",
    diets: ["gluten-free", "dairy-free"],
    cuisine: "Asian",
    ingredients: [
      "coconut milk",
      "green curry paste",
      "chicken thigh",
      "thai basil",
      "fish sauce",
      "palm sugar",
      "thai eggplant",
      "red chili",
      "lime leaves",
      "galangal",
      "lemongrass",
      "jasmine rice"
    ],
    pricePerServing: 4.5,
    popularity: 89
  },
  {
    id: 9,
    title: "Italian Margherita Pizza",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop",
    readyInMinutes: 45,
    servings: 3,
    sourceUrl: "https://example.com/margherita-pizza",
    diets: ["vegetarian"],
    cuisine: "Italian",
    ingredients: [
      "pizza dough",
      "san marzano tomatoes",
      "fresh mozzarella",
      "fresh basil",
      "extra virgin olive oil",
      "sea salt",
      "garlic",
      "oregano",
      "parmesan cheese",
      "semolina flour",
      "active dry yeast",
      "tipo 00 flour",
      "warm water",
      "sugar",
      "kosher salt"
    ],
    pricePerServing: 3.8,
    popularity: 94
  },
  {
    id: 10,
    title: "Mexican Quinoa Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    readyInMinutes: 20,
    servings: 4,
    sourceUrl: "https://example.com/mexican-quinoa-salad",
    diets: ["vegan", "gluten-free"],
    cuisine: "Mexican",
    ingredients: [
      "quinoa",
      "black beans",
      "corn",
      "red bell pepper",
      "cilantro",
      "lime juice",
      "cumin",
      "chili powder"
    ],
    pricePerServing: 2.2,
    popularity: 87
  },
  {
    id: 11,
    title: "French Coq au Vin",
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    readyInMinutes: 120,
    servings: 6,
    sourceUrl: "https://example.com/coq-au-vin",
    diets: [],
    cuisine: "European",
    ingredients: [
      "whole chicken",
      "red wine",
      "bacon",
      "pearl onions",
      "mushrooms",
      "carrots",
      "celery",
      "garlic",
      "thyme",
      "bay leaves",
      "chicken stock",
      "butter",
      "flour",
      "tomato paste",
      "parsley",
      "salt",
      "black pepper",
      "brandy"
    ],
    pricePerServing: 6.8,
    popularity: 76
  },
  {
    id: 12,
    title: "Japanese Miso Soup",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    readyInMinutes: 8,
    servings: 2,
    sourceUrl: "https://example.com/miso-soup",
    diets: ["vegan"],
    cuisine: "Asian",
    ingredients: [
      "miso paste",
      "dashi broth",
      "tofu",
      "green onions"
    ],
    pricePerServing: 1.8,
    popularity: 82
  },
  {
    id: 13,
    title: "Greek Mediterranean Salad",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    readyInMinutes: 12,
    servings: 3,
    sourceUrl: "https://example.com/greek-salad",
    diets: ["vegetarian", "gluten-free"],
    cuisine: "Mediterranean",
    ingredients: [
      "cucumber",
      "tomatoes",
      "red onion",
      "feta cheese",
      "olives",
      "olive oil",
      "red wine vinegar",
      "oregano",
      "salt",
      "black pepper"
    ],
    pricePerServing: 3.2,
    popularity: 91
  },
  {
    id: 14,
    title: "Indian Butter Chicken",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&h=300&fit=crop",
    readyInMinutes: 55,
    servings: 4,
    sourceUrl: "https://example.com/butter-chicken",
    diets: ["gluten-free"],
    cuisine: "Asian",
    ingredients: [
      "chicken breast",
      "tomato sauce",
      "heavy cream",
      "butter",
      "onion",
      "garlic",
      "ginger",
      "garam masala",
      "cumin",
      "coriander",
      "turmeric",
      "paprika",
      "cayenne pepper",
      "yogurt",
      "basmati rice"
    ],
    pricePerServing: 4.2,
    popularity: 93
  },
  {
    id: 15,
    title: "Simple Scrambled Eggs",
            image: "https://plus.unsplash.com/premium_photo-1693086420454-7568e3b8c308?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    readyInMinutes: 3,
    servings: 1,
    sourceUrl: "https://example.com/scrambled-eggs",
    diets: ["vegetarian", "gluten-free"],
    cuisine: "European",
    ingredients: [
      "eggs",
      "butter",
      "salt"
    ],
    pricePerServing: 1.2,
    popularity: 75
  }
];
*/

// ===============================================
// SECTION 3: DOM ELEMENTS
// ===============================================
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const randomRecipeBtn = document.getElementById('random-recipe-btn');
const refreshRecipesBtn = document.getElementById('refresh-recipes-btn');
const favoritesBtn = document.getElementById('favorites-btn');
const recipeContainer = document.getElementById('recipe-container');
const messageDisplay = document.getElementById('message-display');

// ===============================================
// SECTION 3.5: API FUNCTIONS (Week 7)
// ===============================================

/**
 * Week 7: Fetches random recipes from Spoonacular API
 * @param {number} count - Number of recipes to fetch (default: 100 - maximum allowed)
 * @returns {Promise<Array>} Promise that resolves to array of mapped recipes
 */
async function fetchRecipesFromAPI(count = 100) {
    // Check if we have cached recipes first
    const cachedRecipes = getCachedRecipes();
    if (cachedRecipes && cachedRecipes.length >= count) {
        console.log('Using cached recipes');
        return cachedRecipes.slice(0, count);
    }

    // Check if API key is configured
    if (!API_CONFIG.API_KEY) {
        console.error('No API key configured - cannot fetch recipes');
        showMessage('❌ No API key configured. Please set up your Spoonacular API key.', 'error');
        return [];
    }

    try {
        showMessage('🔄 Fetching fresh recipes...', 'loading');
        
        const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RANDOM}?number=${count}&apiKey=${API_CONFIG.API_KEY}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        const mappedRecipes = data.recipes.map(mapSpoonacularToLocal);
        
        // Cache the recipes
        setCachedRecipes(mappedRecipes);
        
        return mappedRecipes;
        
    } catch (error) {
        console.error('Failed to fetch recipes from API:', error);
        showMessage('⚠️ Unable to fetch fresh recipes. Using cached data.', 'error');
        
        // Fallback to cached recipes only (no mock data)
        const fallbackRecipes = getCachedRecipes() || [];
        if (fallbackRecipes.length === 0) {
            showMessage('❌ No cached recipes available. Please check your internet connection and try again.', 'error');
        }
        return fallbackRecipes;
    }
}

/**
 * Week 7: Maps Spoonacular API response to our local recipe format
 * @param {object} spoonacularRecipe - Recipe object from Spoonacular API
 * @returns {object} Recipe object in our local format
 */
function mapSpoonacularToLocal(spoonacularRecipe) {
    // Map diets from boolean flags to array
    const diets = [];
    if (spoonacularRecipe.vegetarian) diets.push('vegetarian');
    if (spoonacularRecipe.vegan) diets.push('vegan');
    if (spoonacularRecipe.glutenFree) diets.push('gluten-free');
    if (spoonacularRecipe.dairyFree) diets.push('dairy-free');

    // Map cuisine (take first one if multiple)
    const cuisine = spoonacularRecipe.cuisines && spoonacularRecipe.cuisines.length > 0 
        ? spoonacularRecipe.cuisines[0] 
        : 'International';

    // Map ingredients (extract names only)
    const ingredients = spoonacularRecipe.extendedIngredients 
        ? spoonacularRecipe.extendedIngredients.map(ing => ing.name)
        : [];

    // Convert price from cents to dollars
    const pricePerServing = spoonacularRecipe.pricePerServing 
        ? (spoonacularRecipe.pricePerServing / 100).toFixed(2)
        : 2.5;

    // Map popularity (use aggregateLikes or spoonacularScore)
    const popularity = spoonacularRecipe.aggregateLikes || 
                      Math.round(spoonacularRecipe.spoonacularScore) || 
                      50;

    return {
        id: spoonacularRecipe.id,
        title: spoonacularRecipe.title,
        image: spoonacularRecipe.image,
        readyInMinutes: spoonacularRecipe.readyInMinutes || 30,
        servings: spoonacularRecipe.servings || 4,
        sourceUrl: spoonacularRecipe.sourceUrl || spoonacularRecipe.spoonacularSourceUrl,
        diets: diets,
        cuisine: cuisine,
        ingredients: ingredients,
        pricePerServing: parseFloat(pricePerServing),
        popularity: popularity
    };
}

/**
 * Week 7: Cache recipes in localStorage
 * @param {Array} recipesToCache - Array of recipes to cache
 */
function setCachedRecipes(recipesToCache) {
    try {
        const cacheData = {
            recipes: recipesToCache,
            timestamp: Date.now(),
            expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        };
        localStorage.setItem('spoonacular_recipes', JSON.stringify(cacheData));
        console.log(`Cached ${recipesToCache.length} recipes`);
    } catch (error) {
        console.warn('Failed to cache recipes:', error);
    }
}

/**
 * Week 7: Get cached recipes from localStorage
 * @returns {Array|null} Array of cached recipes or null if none/expired
 */
function getCachedRecipes() {
    try {
        const cached = localStorage.getItem('spoonacular_recipes');
        if (!cached) return null;
        
        const cacheData = JSON.parse(cached);
        
        // Check if cache has expired
        if (Date.now() > cacheData.expires) {
            localStorage.removeItem('spoonacular_recipes');
            return null;
        }
        
        return cacheData.recipes;
    } catch (error) {
        console.warn('Failed to retrieve cached recipes:', error);
        return null;
    }
}

/**
 * Week 7: Initialize recipes (fetch from API only)
 */
async function initializeRecipes() {
    try {
        const allFetchedRecipes = await fetchRecipesFromAPI(100);
        allRecipes = allFetchedRecipes; // Store all recipes for filtering
        recipes = allFetchedRecipes; // Current working set
        currentPage = 0; // Reset pagination
        console.log(`Loaded ${allRecipes.length} recipes total`);
        
        if (allRecipes.length === 0) {
            showMessage('❌ No recipes available. Please check your API configuration and internet connection.', 'error');
        }
        
        return allRecipes;
    } catch (error) {
        console.error('Failed to initialize recipes:', error);
        allRecipes = [];
        recipes = [];
        showMessage('❌ Failed to load recipes. Please try refreshing the page.', 'error');
        return [];
    }
}

// ===============================================
// SECTION 3.6: FAVORITES FUNCTIONALITY
// ===============================================

/**
 * Get favorite recipes from localStorage
 * @returns {Array} Array of favorite recipe IDs
 */
function getFavoriteRecipes() {
    try {
        const favorites = localStorage.getItem('favorite_recipes');
        return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
        console.warn('Failed to retrieve favorite recipes:', error);
        return [];
    }
}

/**
 * Save favorite recipes to localStorage
 * @param {Array} favorites - Array of favorite recipe IDs
 */
function saveFavoriteRecipes(favorites) {
    try {
        localStorage.setItem('favorite_recipes', JSON.stringify(favorites));
    } catch (error) {
        console.warn('Failed to save favorite recipes:', error);
    }
}

/**
 * Check if a recipe is in favorites
 * @param {number} recipeId - Recipe ID to check
 * @returns {boolean} True if recipe is favorited
 */
function isRecipeFavorited(recipeId) {
    return favoriteRecipes.includes(recipeId);
}

/**
 * Toggle favorite status of a recipe
 * @param {number} recipeId - Recipe ID to toggle
 */
function toggleFavorite(recipeId) {
    if (isRecipeFavorited(recipeId)) {
        // Remove from favorites
        favoriteRecipes = favoriteRecipes.filter(id => id !== recipeId);
        showMessage(`Removed recipe from favorites! ❤️`, 'success');
    } else {
        // Add to favorites
        favoriteRecipes.push(recipeId);
        showMessage(`Added recipe to favorites! 💖`, 'success');
    }
    
    // Save to localStorage
    saveFavoriteRecipes(favoriteRecipes);
    
    // Update heart icon if currently displayed
    updateHeartIcons();
}

/**
 * Update heart icons in currently displayed recipe cards
 */
function updateHeartIcons() {
    const heartButtons = document.querySelectorAll('.heart-btn');
    heartButtons.forEach(btn => {
        const recipeId = parseInt(btn.dataset.recipeId);
        const heartIcon = btn.querySelector('.heart-icon');
        
        if (isRecipeFavorited(recipeId)) {
            heartIcon.textContent = '💖';
            btn.classList.add('favorited');
        } else {
            heartIcon.textContent = '🤍';
            btn.classList.remove('favorited');
        }
    });
}

/**
 * Show favorites view
 */
function showFavoritesView() {
    if (favoriteRecipes.length === 0) {
        displayEmptyFavoritesState();
        return;
    }
    
    // Filter allRecipes to show only favorites
    const favoriteRecipeData = allRecipes.filter(recipe => 
        favoriteRecipes.includes(recipe.id)
    );
    
    isShowingFavorites = true;
    currentPage = 0; // Reset pagination
    
    // Update button state
    favoritesBtn.classList.add('selected');
    
    // Clear filters for clean favorites view
    clearAllFiltersQuiet();
    
    // Display favorite recipes
    displayMultipleRecipes(favoriteRecipeData);
    showMessage(`💖 Showing ${favoriteRecipeData.length} favorite recipe${favoriteRecipeData.length === 1 ? '' : 's'}!`, 'success');
}

/**
 * Show all recipes view (exit favorites)
 */
function showAllRecipesView() {
    isShowingFavorites = false;
    
    // Update button state
    favoritesBtn.classList.remove('selected');
    
    // Show all recipes
    displayMultipleRecipes(allRecipes);
    showMessage('👋 Showing all recipes! Use filters to find your perfect match.', 'success');
}

/**
 * Display empty favorites state
 */
function displayEmptyFavoritesState() {
    recipeContainer.innerHTML = `
        <div class="empty-state">
            <h3>No favorite recipes yet 💔</h3>
            <p>Start exploring recipes and click the heart icon to save your favorites!</p>
            <button class="btn btn-primary" onclick="showAllRecipesView()">
                Explore Recipes
            </button>
        </div>
    `;
    showMessage('Add some recipes to your favorites by clicking the heart icon! 💖', 'error');
}


// ===============================================
// SECTION 4: UTILITY FUNCTIONS
// ===============================================

// -------------------------------------------
// Filter Functions
// -------------------------------------------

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
 * Filters the recipe array based on user-selected criteria
 * 
 * @param {object} filters - Filter selections object containing:
 *   @param {string} filters.diet - Selected dietary restriction
 *   @param {string} filters.cuisine - Selected cuisine type
 *   @param {string} filters.time - Selected cooking time range
 *   @param {string} filters.ingredients - Selected ingredient count range
 * 
 * @returns {array} Filtered array of recipes matching all selected criteria
 */

/**
 * Filters the recipe array based on user-selected criteria
 * 
 * @param {object} filters - Filter selections object containing:
 *   @param {string} filters.diet - Selected dietary restriction
 *   @param {string} filters.cuisine - Selected cuisine type
 *   @param {string} filters.time - Selected cooking time range
 *   @param {string} filters.ingredients - Selected ingredient count range
 * @param {array} recipesToFilter - Array of recipes to filter (defaults to global recipes)
 * 
 * @returns {array} Filtered array of recipes matching all selected criteria
 */

function filterRecipes(filters, recipesToFilter = recipes) {
    // 📚 LEARNING POINT: Array filtering with multiple conditions
    return recipesToFilter.filter(recipe => {
        // Check diet filter - recipe must include the selected diet
        if (filters.diet && !recipe.diets.includes(filters.diet)) {
            return false;
        }
        
        // Check cuisine filter - case-insensitive match
        if (filters.cuisine && recipe.cuisine.toLowerCase() !== filters.cuisine.toLowerCase()) {
            return false;
        }
        
        // Check cooking time filter
        if (filters.time) {
            const time = recipe.readyInMinutes;
            switch(filters.time) {
                case 'under-15':
                    if (time >= 15) return false;
                    break;
                case '15-30':
                    if (time < 15 || time > 30) return false;
                    break;
                case '30-60':
                    if (time < 30 || time > 60) return false;
                    break;
                case 'over-60':
                    if (time <= 60) return false;
                    break;
            }
        }
        
        // Check ingredients count filter
        if (filters.ingredients) {
            const count = recipe.ingredients.length;
            switch(filters.ingredients) {
                case 'under-5':
                    if (count >= 5) return false;
                    break;
                case '6-10':
                    if (count < 6 || count > 10) return false;
                    break;
                case '11-15':
                    if (count < 11 || count > 15) return false;
                    break;
                case 'over-16':
                    if (count <= 16) return false;
                    break;
            }
        }
        
        // If we get here, recipe passes all filters
        return true;
    });
}

/**
 * Search recipes by name or ingredients
 * @param {string} searchTerm - The search term to look for
 * @param {Array} recipesToSearch - Array of recipes to search through
 * @returns {Array} Filtered recipes matching the search term
 */
function searchRecipes(searchTerm, recipesToSearch = recipes) {
    if (!searchTerm || searchTerm.trim() === '') {
        return recipesToSearch; // Return all recipes if no search term
    }
    
    const term = searchTerm.toLowerCase().trim();
    
    return recipesToSearch.filter(recipe => {
        // Search in recipe title
        const titleMatch = recipe.title.toLowerCase().includes(term);
        
        // Search in ingredients
        const ingredientMatch = recipe.ingredients.some(ingredient => 
            ingredient.toLowerCase().includes(term)
        );
        
        // Search in cuisine
        const cuisineMatch = recipe.cuisine.toLowerCase().includes(term);
        
        // Return true if any field matches
        return titleMatch || ingredientMatch || cuisineMatch;
    });
}

/**
 * Sorts an array of recipes based on specified criteria
 * 
 * @param {array} recipesToSort - Array of recipe objects to sort
 * @param {string} sortBy - Sort criteria:
 *   - cooking-time: Sort by preparation time
 *   - popularity: Sort by recipe popularity
 *   - price: Sort by price per serving
 *   - ingredients-count: Sort by number of ingredients
 * @param {boolean} ascending - true for ascending order, false for descending
 * 
 * @returns {array} New array of sorted recipes
 * 
 * Note: Returns original array order if sortBy doesn't match any criteria
 */
function sortRecipes(recipesToSort, sortBy, ascending = true) {
    // 📚 LEARNING POINT: Array sorting with custom comparison functions
    const sorted = [...recipesToSort].sort((a, b) => {
        let valueA, valueB;
        
        switch(sortBy) {
            case 'cooking-time':
                valueA = a.readyInMinutes;
                valueB = b.readyInMinutes;
                break;
            case 'popularity':
                valueA = a.popularity;
                valueB = b.popularity;
                break;
            case 'price':
                valueA = a.pricePerServing;
                valueB = b.pricePerServing;
                break;
            case 'ingredients-count':
                valueA = a.ingredients.length;
                valueB = b.ingredients.length;
                break;
            default:
                return 0; // No sorting
        }
        
        if (ascending) {
            return valueA - valueB;
        } else {
            return valueB - valueA;
        }
    });
    
    return sorted;
}

// -------------------------------------------
// Display Functions
// -------------------------------------------

/**
 * Creates HTML for a recipe card using real recipe data
 * @param {object} recipe - Recipe object from the recipes array
 * @returns {string} HTML string for the recipe card
 */
function createRecipeCardHTML(recipe) {
    // 📚 WEEK 6 LEARNING POINT: Object property access using dot notation
    const ingredientsList = recipe.ingredients.slice(0, 6).join(', ') + 
                           (recipe.ingredients.length > 6 ? '...' : '');
    
    // Check if recipe is favorited
    const isFavorited = isRecipeFavorited(recipe.id);
    const heartIcon = isFavorited ? '💖' : '🤍';
    const heartClass = isFavorited ? 'favorited' : '';
    
    return `
        <div class="recipe-card fade-in">
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
                <button class="heart-btn ${heartClass}" data-recipe-id="${recipe.id}" onclick="toggleFavorite(${recipe.id})">
                    <span class="heart-icon">${heartIcon}</span>
                </button>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="recipe-time">⏱️ ${recipe.readyInMinutes} min</span>
                    <span class="recipe-difficulty">👨‍🍳 ${recipe.servings} servings</span>
                </div>
                <div class="recipe-details">
                    <div><strong>Cuisine:</strong> ${recipe.cuisine}</div>
                    <div><strong>Diet:</strong> ${recipe.diets.length > 0 ? recipe.diets.join(', ') : 'No restrictions'}</div>
                    <div><strong>Price:</strong> $${recipe.pricePerServing}/serving</div>
                </div>
                <div class="recipe-description">
                    <strong>Ingredients:</strong> ${ingredientsList}
                </div>
            </div>
        </div>
    `;
}

/**
 * 📚 WEEK 6 NEW FUNCTION: Display multiple recipes in a grid layout with infinite scroll
 * @param {array} recipesToDisplay - Array of recipe objects to display
 * @param {boolean} append - Whether to append to existing recipes or replace them
 */
function displayMultipleRecipes(recipesToDisplay, append = false) {
    // 📚 LEARNING POINT: Array methods - using map to transform each recipe into HTML
    if (recipesToDisplay.length === 0 && !append) {
        displayEmptyState();
        return;
    }
    
    // Reset pagination when not appending
    if (!append) {
        currentPage = 0;
        displayedRecipes = recipesToDisplay;
    }
    
    // Get recipes to show (first page or all if less than page size)
    const recipesToShow = getRecipesToShow(recipesToDisplay, append);
    
    if (recipesToShow.length === 0 && append) {
        return; // No more recipes to load
    }
    
    // Create grid container and populate with recipe cards
    const recipeCards = recipesToShow.map(recipe => createRecipeCardHTML(recipe)).join('');
    
    if (append) {
        // Append to existing grid
        const existingGrid = recipeContainer.querySelector('.recipe-grid');
        if (existingGrid) {
            existingGrid.innerHTML += recipeCards;
        }
    } else {
        // Create new grid
        recipeContainer.innerHTML = `
            <div class="recipe-grid">
                ${recipeCards}
            </div>
        `;
    }
    
    // Update message to show count
    if (!append) {
        const totalCount = displayedRecipes.length;
        const showingCount = Math.min(recipesPerPage, totalCount);
        const message = totalCount > recipesPerPage 
            ? `📚 Showing ${showingCount} of ${totalCount} recipes (scroll for more)`
            : `📚 Found ${totalCount} recipe${totalCount === 1 ? '' : 's'} for you!`;
        showMessage(message, 'success');
        
        // Add infinite scroll listener
        addInfiniteScrollListener();
    }
}

/**
 * Get recipes to show based on pagination
 * @param {array} recipesToDisplay - Array of all recipes to display
 * @param {boolean} append - Whether we're appending or starting fresh
 * @returns {array} Array of recipes for current page
 */
function getRecipesToShow(recipesToDisplay, append) {
    const startIndex = append ? (currentPage + 1) * recipesPerPage : 0;
    const endIndex = startIndex + recipesPerPage;
    
    if (append) {
        currentPage++;
    }
    
    return recipesToDisplay.slice(startIndex, endIndex);
}

/**
 * Add infinite scroll listener
 */
function addInfiniteScrollListener() {
    // Remove existing listener to prevent duplicates
    window.removeEventListener('scroll', handleInfiniteScroll);
    
    // Add new listener
    window.addEventListener('scroll', handleInfiniteScroll);
}

/**
 * Handle infinite scroll functionality
 */
function handleInfiniteScroll() {
    // Check if user scrolled near bottom of page
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000) {
        // Check if there are more recipes to load
        const totalShown = (currentPage + 1) * recipesPerPage;
        if (totalShown < displayedRecipes.length) {
            // Load more recipes
            displayMultipleRecipes(displayedRecipes, true);
            
            // Update message
            const newTotalShown = Math.min((currentPage + 1) * recipesPerPage, displayedRecipes.length);
            const message = newTotalShown < displayedRecipes.length 
                ? `📚 Showing ${newTotalShown} of ${displayedRecipes.length} recipes (scroll for more)`
                : `📚 Showing all ${displayedRecipes.length} recipes`;
            showMessage(message, 'success');
        }
    }
}

/**
 * 📚 WEEK 6 NEW FUNCTION: Display empty state when no recipes match
 */
function displayEmptyState() {
    recipeContainer.innerHTML = `
        <div class="empty-state">
            <h3>No recipes found 😕</h3>
            <p>Try adjusting your filters to find more recipes!</p>
        </div>
    `;
    showMessage('No recipes match your current filters. Try different selections!', 'error');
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

// Remove duplicate function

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
 * 📚 WEEK 6 NEW FUNCTION: Get and display a random recipe
 */
function getRandomRecipe() {
    // 📚 LEARNING POINT: Generating random numbers and array access
    const randomIndex = Math.floor(Math.random() * allRecipes.length);
    const randomRecipe = allRecipes[randomIndex];
    
    // Clear any existing filters to show the random recipe clearly
    clearAllFiltersQuiet();
    
    // Display the single random recipe
    displayMultipleRecipes([randomRecipe]);
    showMessage(`🎲 Here's a random recipe for you: ${randomRecipe.title}! Feeling adventurous?`, 'success');
}

/**
 * Week 7: Refresh recipes by clearing cache and fetching new ones from API
 */
async function refreshRecipes() {
    // Clear cached recipes
    localStorage.removeItem('spoonacular_recipes');
    
    try {
        showMessage('🔄 Fetching fresh recipes...', 'loading');
        
        // Force fetch new recipes from API
        const freshRecipes = await fetchRecipesFromAPI(100);
        allRecipes = freshRecipes;
        recipes = freshRecipes;
        currentPage = 0; // Reset pagination
        
        // Clear any filters and display new recipes with infinite scroll
        clearAllFiltersQuiet();
        displayMultipleRecipes(allRecipes);
        showMessage(`✨ Loaded ${allRecipes.length} fresh recipes! Discover something new!`, 'success');
        
    } catch (error) {
        console.error('Failed to refresh recipes:', error);
        showMessage('⚠️ Unable to fetch fresh recipes. Please try again later.', 'error');
    }
}

// -------------------------------------------
// State Management Functions
// -------------------------------------------

/**
 * Clears all filters without updating the display
 */
function clearAllFiltersQuiet() {
    // Clear custom dropdowns
    const customDropdowns = document.querySelectorAll('.custom-dropdown');
    customDropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger .dropdown-text');
        const options = dropdown.querySelectorAll('.dropdown-option');
        const defaultValue = dropdown.dataset.default;
        
        // Reset to default text
        if (trigger && defaultValue) {
            trigger.textContent = defaultValue;
        }
        
        // Clear selected states
        options.forEach(opt => opt.classList.remove('selected'));
        
        // Clear stored selected value
        dropdown.dataset.selectedValue = '';
    });
    
    // Clear radio buttons
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.checked = false;
    });
    
    // Clear sort order buttons
    const orderDesc = document.getElementById('order-desc');
    const orderAsc = document.getElementById('order-asc');
    orderDesc.classList.remove('selected');
    orderAsc.classList.add('selected');
    
    // Reset sort selected class
    updateSortSelectedClass();
}

/**
 * Clears all filter selections and resets the display
 */
function clearAllFilters() {
    // Clear custom dropdowns
    const customDropdowns = document.querySelectorAll('.custom-dropdown');
    customDropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger .dropdown-text');
        const options = dropdown.querySelectorAll('.dropdown-option');
        const defaultValue = dropdown.dataset.default;
        
        // Reset to default text
        if (trigger && defaultValue) {
            trigger.textContent = defaultValue;
        }
        
        // Clear selected states
        options.forEach(opt => opt.classList.remove('selected'));
        
        // Clear stored selected value
        dropdown.dataset.selectedValue = '';
    });
    
    // Clear radio buttons
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.checked = false;
    });
    
    // Clear sort order buttons
    const orderDesc = document.getElementById('order-desc');
    const orderAsc = document.getElementById('order-asc');
    orderDesc.classList.remove('selected');
    orderAsc.classList.add('selected');
    
    // Clear search input
    const searchInput = document.getElementById('recipe-search');
    if (searchInput) {
        searchInput.value = '';
        updateClearSearchButton(false);
    }
    
    // Reset sort selected class
    updateSortSelectedClass();
    
    // 📚 WEEK 6 UPDATE: Show all recipes instead of placeholder
    displayMultipleRecipes(allRecipes);
    showMessage('👋 Filters and search cleared! Showing all recipes.');
}

/**
 * 📚 WEEK 6 UPDATED: Main function that handles filtering and displaying recipes
 */
function findRecipe() {
    // Exit favorites view if filters are being applied
    if (isShowingFavorites) {
        isShowingFavorites = false;
        favoritesBtn.classList.remove('selected');
    }
    
    // 📚 LEARNING POINT: Function calling other functions
    const filters = getAllFilters();
    
    // Get search term
    const searchInput = document.getElementById('recipe-search');
    const searchTerm = searchInput ? searchInput.value.trim() : '';
    
    // Start with all fetched recipes
    let recipesToShow = [...allRecipes];
    
    // Apply search first if there's a search term
    if (searchTerm) {
        recipesToShow = searchRecipes(searchTerm, recipesToShow);
        updateClearSearchButton(true);
    } else {
        updateClearSearchButton(false);
    }
    
    // Apply filters if any are selected
    const hasAnyFilter = filters.diet || filters.cuisine || filters.time || filters.ingredients;
    
    if (hasAnyFilter) {
        // 📚 WEEK 6 LEARNING: Use array filtering instead of hardcoded suggestions
        recipesToShow = filterRecipes(filters, recipesToShow);
    }
    
    // Apply sorting if selected
    if (filters.sort && recipesToShow.length > 0) {
        // Check if descending order is selected
        const orderDesc = document.getElementById('order-desc');
        const ascending = !orderDesc.classList.contains('selected');
        recipesToShow = sortRecipes(recipesToShow, filters.sort, ascending);
    }
    
    // Update the working recipe set
    recipes = recipesToShow;
    
    // Display the results with infinite scroll
    displayMultipleRecipes(recipesToShow);
    
    // Create informative message
    let message = '';
    const hasSearch = searchTerm && searchTerm.length > 0;
    
    if (hasAnyFilter || hasSearch) {
        const totalCount = recipesToShow.length;
        const showingCount = Math.min(recipesPerPage, totalCount);
        message = `Found ${totalCount} recipe${totalCount === 1 ? '' : 's'}`;
        
        if (hasSearch) message += ` matching "${searchTerm}"`;
        if (filters.diet) message += ` for ${filters.diet} diet`;
        if (filters.cuisine) message += ` from ${filters.cuisine} cuisine`;
        if (filters.time) message += ` with ${filters.time.replace('-', ' to ')} cooking time`;
        if (filters.ingredients) message += ` with ${filters.ingredients.replace('-', ' to ')} ingredients`;
        if (filters.sort) {
            const orderDesc = document.getElementById('order-desc');
            const order = orderDesc.classList.contains('selected') ? 'descending' : 'ascending';
            message += `, sorted by ${filters.sort.replace('-', ' ')} (${order})`;
        }
        
        if (totalCount > recipesPerPage) {
            message += ` (showing first ${showingCount}, scroll for more)`;
        }
    } else {
        const totalCount = recipesToShow.length;
        const showingCount = Math.min(recipesPerPage, totalCount);
        message = `Showing ${showingCount} of ${totalCount} recipes`;
        if (filters.sort) {
            const orderDesc = document.getElementById('order-desc');
            const order = orderDesc.classList.contains('selected') ? 'descending' : 'ascending';
            message += `, sorted by ${filters.sort.replace('-', ' ')} (${order})`;
        }
        if (totalCount > recipesPerPage) {
            message += ` (scroll for more)`;
        }
    }
    
    if (recipesToShow.length === 0) {
        showMessage('No recipes match your filters. Try adjusting your selections!', 'error');
    } else {
        showMessage(message, 'success');
    }
}

/**
 * Update the visibility of the clear search button
 * @param {boolean} show - Whether to show the clear button
 */
function updateClearSearchButton(show) {
    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
        if (show) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }
    }
}

/**
 * Clear the search input and refresh results
 */
function clearSearch() {
    const searchInput = document.getElementById('recipe-search');
    if (searchInput) {
        searchInput.value = '';
        updateClearSearchButton(false);
        findRecipe(); // Refresh the results
    }
}

/**
 * Handle search input changes with debounce for better performance
 */
let searchTimeout;
function handleSearchInput() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        findRecipe();
    }, 300); // 300ms delay for better UX
}

// ===============================================
// SECTION 5: EVENT HANDLERS & INITIALIZATION
// ===============================================

// When the "Clear Filters" button is clicked, run the clearAllFilters function
clearFiltersBtn.addEventListener('click', function() {
    // Trigger broom sweeping animation
    const broomIcon = clearFiltersBtn.querySelector('.broom-icon');
    broomIcon.style.animation = 'none';
    broomIcon.offsetHeight; // Trigger reflow
    broomIcon.style.animation = 'broomSweep 1.2s ease-in-out';
    
    clearAllFilters();
});

// 📚 WEEK 6 NEW: When the "Random Recipe" button is clicked, show a random recipe
randomRecipeBtn.addEventListener('click', function() {
    // Trigger dice throw animation that plays completely, then returns to hover state
    const diceIcon = randomRecipeBtn.querySelector('.dice-icon');
    
    // Temporarily add a class to trigger the throw animation
    diceIcon.classList.add('throwing');
    
    // Remove the class after animation completes so hover can resume
    setTimeout(() => {
        diceIcon.classList.remove('throwing');
    }, 1200); // Match the 1.2s animation duration
    
    getRandomRecipe();
});

// Week 7 NEW: When the "Fresh Recipes" button is clicked, fetch new recipes from API
refreshRecipesBtn.addEventListener('click', function() {
    // Add fast burst animation for immediate feedback
    const refreshIcon = refreshRecipesBtn.querySelector('.refresh-icon');
    refreshIcon.classList.add('burst-spin');
    
    // Remove burst after 1 second, then it returns to normal hover rotation
    setTimeout(() => {
        refreshIcon.classList.remove('burst-spin');
    }, 1000);
    
    // Add loading class for shimmer effect during API call
    refreshRecipesBtn.classList.add('loading');
    
    // Call the refresh function and remove loading state when done
    refreshRecipes().finally(() => {
        refreshRecipesBtn.classList.remove('loading');
    });
});

// Favorites button event listener
favoritesBtn.addEventListener('click', function() {
    // Add heart animation
    const heartIcon = favoritesBtn.querySelector('.heart-icon');
    heartIcon.style.animation = 'heartPulse 0.6s ease-in-out';
    
    // Remove animation after completion
    setTimeout(() => {
        heartIcon.style.animation = '';
    }, 600);
    
    // Toggle between favorites view and all recipes view
    if (isShowingFavorites) {
        showAllRecipesView();
    } else {
        showFavoritesView();
    }
});

// Search functionality event listeners
const searchInput = document.getElementById('recipe-search');
const searchBtn = document.getElementById('search-btn');
const clearSearchBtn = document.getElementById('clear-search-btn');

// Add event listeners for search functionality
if (searchInput) {
    // Handle typing in search input (with debounce)
    searchInput.addEventListener('input', handleSearchInput);
    
    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            findRecipe();
        }
    });
}

// Handle search button click
if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        findRecipe();
    });
}

// Handle clear search button click
if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function() {
        clearSearch();
    });
}

// 📚 LEARNING POINT: Document ready
// This runs when the page finishes loading
document.addEventListener('DOMContentLoaded', async function() {
    // Week 7: Initialize recipes from API
    showMessage('� Loading recipes...', 'loading');
    
    try {
        await initializeRecipes();
        
        // Display all recipes on page load with infinite scroll
        displayMultipleRecipes(allRecipes);
        showMessage('👋 Welcome! Browse all recipes below or use filters to find your perfect match.');
        
    } catch (error) {
        console.error('Failed to load recipes:', error);
        showMessage('⚠️ Failed to load recipes. Please try refreshing the page.', 'error');
    }

    // Hero CTA Button scrolls to filters section with enhanced parallax during scroll
    const heroCtaBtn = document.getElementById('hero-cta-btn');
    if (heroCtaBtn) {
        heroCtaBtn.addEventListener('click', function() {
            const filtersSection = document.querySelector('.filters-section');
            if (filtersSection) {
                isAutoScrolling = true;
                
                // Custom slow smooth scroll
                const targetPosition = filtersSection.offsetTop;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 2000; // 2 seconds for slower scroll
                let start = null;
                
                function animateScroll(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const percentage = Math.min(progress / duration, 1);
                    
                    // Easing function for smooth acceleration/deceleration
                    const easeInOutCubic = percentage => 
                        percentage < 0.5 
                            ? 4 * percentage * percentage * percentage
                            : 1 - Math.pow(-2 * percentage + 2, 3) / 2;
                    
                    const currentPosition = startPosition + (distance * easeInOutCubic(percentage));
                    window.scrollTo(0, currentPosition);
                    
                    if (progress < duration) {
                        requestAnimationFrame(animateScroll);
                    } else {
                        isAutoScrolling = false;
                    }
                }
                
                requestAnimationFrame(animateScroll);
            }
        });
    }

    // NOTE: Custom dropdown event listeners are handled in initializeCustomDropdowns()
    // No need for separate dropdown event listeners here since custom dropdowns 
    // automatically call findRecipe() when options are selected
    
    // Add event listeners to radio buttons (sort)
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateSortSelectedClass();
            // Auto-update results when sorting changes
            findRecipe();
        });
    });
    
    // 📚 WEEK 6 NEW: Add event listeners to order direction buttons
    const orderDesc = document.getElementById('order-desc');
    const orderAsc = document.getElementById('order-asc');
    
    // Set default to ascending
    orderAsc.classList.add('selected');
    
    orderDesc.addEventListener('click', function() {
        orderDesc.classList.add('selected');
        orderAsc.classList.remove('selected');
        findRecipe(); // Re-apply current filters with new sort order
    });
    
    orderAsc.addEventListener('click', function() {
        orderAsc.classList.add('selected');
        orderDesc.classList.remove('selected');
        findRecipe(); // Re-apply current filters with new sort order
    });
    
    // Initial state for sort selected
    updateSortSelectedClass();
    
    // Initialize custom dropdowns
    initializeCustomDropdowns();
});

// ==================================
// CUSTOM DROPDOWN FUNCTIONALITY
// ==================================

/**
 * Initialize all custom dropdown functionality
 */
function initializeCustomDropdowns() {
    const dropdowns = document.querySelectorAll('.custom-dropdown');
    
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        const menu = dropdown.querySelector('.dropdown-menu');
        const options = dropdown.querySelectorAll('.dropdown-option');
        const name = dropdown.dataset.name;
        const defaultValue = dropdown.dataset.default;
        
        // Set initial display text
        if (defaultValue) {
            trigger.querySelector('.dropdown-text').textContent = defaultValue;
        }
        
        // Toggle dropdown on trigger click
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllDropdowns();
            toggleDropdown(dropdown);
        });
        
        // Handle option selection
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                selectDropdownOption(dropdown, option, name);
                closeDropdown(dropdown);
            });
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        closeAllDropdowns();
    });
    
    // Close dropdowns on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllDropdowns();
        }
    });
}

/**
 * Toggle a specific dropdown open/closed
 */
function toggleDropdown(dropdown) {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    const isOpen = menu.classList.contains('show');
    
    if (isOpen) {
        closeDropdown(dropdown);
    } else {
        openDropdown(dropdown);
    }
}

/**
 * Open a specific dropdown
 */
function openDropdown(dropdown) {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    trigger.classList.add('active');
    menu.classList.add('show');
}

/**
 * Close a specific dropdown
 */
function closeDropdown(dropdown) {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    trigger.classList.remove('active');
    menu.classList.remove('show');
}

/**
 * Close all dropdowns
 */
function closeAllDropdowns() {
    const dropdowns = document.querySelectorAll('.custom-dropdown');
    dropdowns.forEach(dropdown => {
        closeDropdown(dropdown);
    });
}

/**
 * Handle dropdown option selection
 */
function selectDropdownOption(dropdown, option, name) {
    console.log('selectDropdownOption called:', name, option.dataset.value); // Debug log
    const trigger = dropdown.querySelector('.dropdown-trigger .dropdown-text');
    const options = dropdown.querySelectorAll('.dropdown-option');
    const value = option.dataset.value;
    
    // Update trigger text
    trigger.textContent = option.textContent;
    
    // Update selected states
    options.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');
    
    // Store the selected value for filtering
    dropdown.dataset.selectedValue = value;
    
    // Trigger filtering
    findRecipe();
}

/**
 * Get selected value from custom dropdown (updated for new structure)
 */
function getSelectedFilter(name) {
    // For custom dropdowns (diet, cuisine, time, ingredients)
    const dropdown = document.querySelector(`.custom-dropdown[data-name="${name}"]`);
    if (dropdown) {
        const selectedValue = dropdown.dataset.selectedValue || '';
        console.log('getSelectedFilter:', name, '=', selectedValue); // Debug log
        return selectedValue;
    }
    
    // For radio buttons (sort)
    const selectedRadio = document.querySelector(`input[name="${name}"]:checked`);
    return selectedRadio ? selectedRadio.value : '';
}
