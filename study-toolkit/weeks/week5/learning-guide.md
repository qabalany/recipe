# Week 5 - JavaScript Functions & Conditionals Learning Guide

## 🎯 **What You'll Learn This Week**

### **1. Functions** 📦

Functions are like recipes for your code - they package up instructions that you can use over and over again.

**Why use functions?**

- Keep code organized
- Avoid repeating yourself
- Make code easier to read and debug
- Break big problems into smaller pieces

**Example from our project:**

```javascript
// Instead of writing this code multiple times...
const selectedRadio = document.querySelector(`input[name="diet"]:checked`);
const value = selectedRadio ? selectedRadio.value : "";

// We create a function and reuse it!
function getSelectedFilter(name) {
  const selectedRadio = document.querySelector(`input[name="${name}"]:checked`);
  return selectedRadio ? selectedRadio.value : "";
}
```

### **2. Conditional Statements** 🔀

Conditionals let your code make decisions - like "if this, then do that".

**Types we use:**

- `if/else` statements
- Ternary operator `? :`
- Multiple conditions with `&&` and `||`

**Example from the project:**

```javascript
if (filters.diet && recipeSuggestions[filters.diet]) {
  return recipeSuggestions[filters.diet]; // Found a diet-specific recipe
} else if (filters.cuisine && recipeSuggestions[filters.cuisine]) {
  return recipeSuggestions[filters.cuisine]; // Found a cuisine-specific recipe
} else {
  return null; // No specific match found
}
```

### **3. DOM Manipulation** 🎨

The DOM (Document Object Model) is how JavaScript talks to your HTML page.

**What learned:**

- `document.getElementById()` - Find elements by ID
- `document.querySelector()` - Find elements by CSS selector
- `innerHTML` - Change the content inside an element
- `textContent` - Change just the text
- `addEventListener()` - Listen for user actions

### **4. Event Handling** 👆

Events are things that happen on your webpage - clicks, typing, page loading, etc.

**Example from our project:**

```javascript
findRecipeBtn.addEventListener("click", findRecipe);
// When button is clicked → run the findRecipe function
```

## 🛠️ **Key Concepts Explained**

### **Objects for Data Organization**

```javascript
const recipeSuggestions = {
  vegan: {
    title: "Vegan Buddha Bowl",
    description: "A colorful and nutritious bowl...",
    time: "25 min",
    difficulty: "Easy",
  },
};
```

- Objects store related information together
- Use dot notation to access: `recipeSuggestions.vegan.title`

### **Template Literals**

```javascript
return `
    <div class="recipe-card">
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
    </div>
`;
```

- Use backticks `` ` `` instead of quotes
- Embed variables with `${variableName}`
- Can span multiple lines

### **Early Return Pattern**

```javascript
function findRecipe() {
  if (!hasAnyFilter) {
    showMessage("Please select a filter", "error");
    return; // Stop here if no filters selected
  }
  // Continue with the rest of the function...
}
```

- Exit a function early if conditions aren't met
- Makes code cleaner and easier to read

## 🔍 **Code Walkthrough**

### **How Our Recipe Finder Works:**

1. **User clicks "Find Recipe" button**
2. **`getAllFilters()`** → Collects all selected options
3. **`getRecipeSuggestion()`** → Uses conditionals to pick a recipe
4. **`createRecipeCardHTML()`** → Builds the HTML for the recipe
5. **`displayRecipe()`** → Shows the recipe on the page
6. **`showMessage()`** → Gives feedback to the user






## 🎯 **Week 5 Achievements**

✅ Built a complete interactive filter system
✅ Used functions to organize code logically  
✅ Implemented conditional logic for recipe suggestions
✅ Created responsive design matching Figma mockup
✅ Added event handling for user interactions
✅ Prepared code structure for future API integration

**Great job! You've mastered the fundamentals of JavaScript programming!** 🎉





## 🚀 **Next Week (week6) Preview**

** will add:**

- **Arrays** - Lists of recipes instead of single suggestions
- **Loops** - Display all matching recipes, not just one
- **Array Methods** - `filter()`, `sort()`, `forEach()`
- **Object Properties** - Work with complex recipe data

### **Future code:**

   for Week 6 when we'll:

- Replace single recipes with arrays of recipes
- Use loops to display multiple recipes
- Add real data from APIs

## 💡 **Tips for Success**

### **Function Best Practices:**

- Give functions clear, descriptive names
- Keep functions small and focused on one task
- Use comments to explain what complex parts do
- Return values when functions calculate something

### **Conditional Best Practices:**

- Check the most specific conditions first
- Use early returns to avoid deeply nested if statements
- Give meaningful variable names for conditions

### **DOM Manipulation Tips:**

- Store element references in variables (don't query repeatedly)
- Use template literals for complex HTML
- Add CSS classes instead of inline styles
