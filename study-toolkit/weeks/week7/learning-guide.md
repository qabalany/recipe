# Week 7 - API Integration Learning Guide

## 🎯 What You'll Learn This Week

### 1. APIs & Fetching Data

- What is an API?
- How to use `fetch()` to get data from Spoonacular
- Understanding JSON responses

### 2. Dynamic UI Updates

- Displaying real recipe data from the API
- Handling loading states and errors
- Updating the DOM with fetched data

### 3. Filtering & Sorting API Data

- Adapting filter/sort logic to API response format
- Managing API rate limits and quotas
- Caching data with localStorage

### 4. Search Functionality

- Implementing search by recipe name or ingredient
- Handling user input and updating results

---

## 🛠️ Key Concepts Explained

### Fetch Example

```javascript
fetch("https://api.spoonacular.com/recipes/random?number=5&apiKey=YOUR_KEY")
  .then((response) => response.json())
  .then((data) => displayRecipes(data.recipes));
```

### Handling Loading State

```javascript
function showLoading() {
  document.querySelector(".loading").classList.remove("hidden");
}
```

### Caching Example

```javascript
localStorage.setItem("recipes", JSON.stringify(fetchedRecipes));
const storedRecipes = JSON.parse(localStorage.getItem("recipes"));
```

---

## 🚀 Week 7 Achievements

- Fetch and display real recipes from Spoonacular
- Handle loading and error states
- Implement search and caching
- Prepare code for TypeScript migration next week
