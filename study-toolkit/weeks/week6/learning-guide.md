# Week 6 - Arrays & Objects Learning Guide

## 🎯 What You'll Learn This Week

### 1. Arrays

- How to create and use arrays in JavaScript
- Accessing elements by index
- Adding, removing, and updating items
- Using array methods: `forEach`, `filter`, `map`, `sort`

### 2. Objects

- Creating objects to store related data
- Accessing properties with dot and bracket notation
- Nesting objects and arrays for complex data

### 3. Dynamic Content Generation

- Looping through arrays to display multiple recipe cards
- Using template literals for dynamic HTML
- Updating the DOM with multiple elements

### 4. Filtering & Sorting

- Filtering arrays based on user-selected criteria
- Sorting arrays by cooking time, popularity, price, or ingredient count
- Combining multiple filters for advanced search

### 5. Empty States & User Feedback

- Showing messages when no recipes match filters
- Handling edge cases and errors gracefully

---

## 🛠️ Key Concepts Explained

### Array Example

```javascript
const recipes = [
  { title: "Vegan Lentil Soup", cuisine: "Mediterranean" },
  { title: "Pesto Pasta", cuisine: "Italian" },
];
console.log(recipes[0].title); // "Vegan Lentil Soup"
```

### Object Example

```javascript
const recipe = {
  title: "Vegan Lentil Soup",
  ingredients: ["lentils", "carrots", "onion"],
};
console.log(recipe.ingredients[1]); // "carrots"
```

### Filtering Example

```javascript
const veganRecipes = recipes.filter((r) => r.diets.includes("vegan"));
```

### Sorting Example

```javascript
const sortedByTime = recipes.sort(
  (a, b) => a.readyInMinutes - b.readyInMinutes
);
```

---

## 🚀 Week 6 Achievements

- Display all recipes from array
- Filter and sort recipes dynamically
- Show empty state messages
- Responsive grid layout for multiple cards
- Code ready for API integration next week
