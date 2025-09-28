# Week 6 - Arrays & Objects Preparation

**Week Duration:** [To be filled when started]  
**Focus:** Arrays, Objects, Dynamic Content, Array Methods  
**Status:** 📋 Planning Phase

## 🎯 Learning Objectives (From weekly-info-week6.md)

### Primary Goals

- [ ] **Arrays in JavaScript:** Create and manipulate arrays effectively
- [ ] **Objects in JavaScript:** Work with complex object structures
- [ ] **Array Access:** Use index notation and array methods
- [ ] **Object Access:** Use dot notation for object properties
- [ ] **Array Methods:** Implement forEach() and filter()
- [ ] **Loops:** Iterate through arrays to display content

### Secondary Goals

- [ ] **Multiple Recipe Display:** Show all recipes instead of single suggestions
- [ ] **Advanced Filtering:** Filter arrays based on multiple criteria
- [ ] **Sorting Implementation:** Sort recipes by different properties
- [ ] **Random Recipe Feature:** Select random items from arrays
- [ ] **Empty States:** Handle no-results scenarios gracefully

## 🚀 Features to Implement

### Must Have (Week 6 Requirements)

- [ ] **Display All Recipes** - Show entire recipe array when page loads
- [ ] **Array-Based Filtering** - Filter recipes by cuisine, diets, time, ingredients
- [ ] **Sorting Functionality** - Sort by ingredients count, cooking time, etc.
- [ ] **Random Recipe Button** - Select and display random recipe from array
- [ ] **Empty State Handling** - Show meaningful message when no matches found
- [ ] **DOM Updates** - Update results dynamically in DOM

### Nice to Have (Stretch Goals)

- [ ] **Multiple Filter Support** - Combine filters (e.g., vegan + Italian)
- [ ] **Advanced Sorting** - Sort ascending/descending
- [ ] **Recipe Count Display** - Show number of matching recipes
- [ ] **Filter Reset Options** - Individual filter clearing

## 📚 New Concepts for Week 6

### Array Methods

**What they are:** Built-in JavaScript functions for working with arrays
**Why they matter:** More efficient than manual loops for common tasks
**Key methods to learn:**

- `forEach()` - Execute function for each array item
- `filter()` - Create new array with items that pass a test
- `map()` - Transform each item and create new array
- `sort()` - Arrange items in order

### Object Properties Access

**What it is:** Different ways to get data from objects
**Dot notation:** `recipe.title`
**Bracket notation:** `recipe['cooking-time']`
**Why it matters:** Real recipe data has nested properties

### Dynamic DOM Generation

**What it is:** Creating HTML elements with JavaScript
**Why needed:** Display varying numbers of recipe cards
**Methods to use:**

- Template literals for HTML strings
- `innerHTML` for multiple elements
- CSS Grid/Flexbox for layout

## 🛠️ Technical Implementation Plan

### Data Structure

Using the provided recipe array with structure:

```javascript
{
  id: 1,
  title: "Vegan Lentil Soup",
  image: "./chicken.webp",
  readyInMinutes: 30,
  servings: 4,
  sourceUrl: "https://example.com/...",
  diets: ["vegan"],
  cuisine: "Mediterranean",
  ingredients: [...],
  pricePerServing: 2.5,
  popularity: 85
}
```

### Functions to Modify/Create

- **Week 5 → Week 6 Transitions:**
  - `displayRecipe()` → `displayMultipleRecipes()`
  - `getRecipeSuggestion()` → `filterRecipes()`
  - Add `sortRecipes()` function
  - Add `getRandomRecipe()` function
  - Add `displayEmptyState()` function

### CSS Updates Needed

- `.recipe-grid` class (already prepared in Week 5 CSS)
- Multiple recipe card layout
- Empty state styling
- Loading state animations

## 🧪 Testing Strategy

### Functionality Tests

- [ ] All 7 recipes display on page load
- [ ] Filtering works for each category
- [ ] Sorting changes recipe order
- [ ] Random recipe shows different results
- [ ] Empty state appears when no matches
- [ ] Previous Week 5 functionality still works


### User Experience Tests

- [ ] Multiple recipes don't overwhelm the interface
- [ ] Clear visual hierarchy between recipes
- [ ] Easy to scan and compare recipes
- [ ] Mobile experience remains excellent

## 💡 Anticipated Challenges

### Challenge 1: Complex Filtering Logic

**Potential Problem:** Multiple filters need to work together
**Planned Solution:** Array method chaining (filter().filter())
**Learning Opportunity:** Functional programming concepts


## 🔗 Resources to Review

### Before Starting Week 6

- [ ] **MDN Array Methods:** forEach, filter, map, sort documentation
- [ ] **JavaScript Objects:** Dot notation vs bracket notation
- [ ] **CSS Grid:** Auto-fit and auto-fill differences
- [ ] **Week 6 Context:** Re-read requirements and example recipes

## 📝 Code Architecture Preparation

### New Architecture Needs

- **Data Management:** How to store and access the recipe array
- **State Management:** Track current filters and sorting options
- **Event Handling:** Manage events on multiple dynamic elements
- **Error Handling:** Graceful failures when data is missing

## 🎯 Success Criteria for Week 6

**Technical Goals:**

- [ ] Demonstrate mastery of array methods
- [ ] Show understanding of object property access
- [ ] Implement effective filtering and sorting algorithms
- [ ] Create responsive multi-item layouts

**User Experience Goals:**

- [ ] Seamless transition from Week 5 to Week 6 features
- [ ] Intuitive filtering and sorting interactions
- [ ] Clear empty states and user feedback
- [ ] Maintained responsive design quality

---
