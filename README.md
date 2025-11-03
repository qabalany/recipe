# Recipe Library 🍳

**Live Site:** [recipe.fartist.live]

Recipe Library is a progressive web application built over 3 weeks as part of the _Frontend Development with JavaScript_ course. This project demonstrates the journey from basic JavaScript functions to a fully functional recipe discovery app with API integration and TypeScript.

---

## 🎯 Project Progression Overview

This project spans **Weeks 5-7** of the course, with each week building upon the previous:

## 📈 Progress Tracking

| Week | Focus                    | Status      | Features Added                                       |
| ---- | ------------------------ | ----------- | ---------------------------------------------------- |
| 5    | Functions & Conditionals | ✅ Complete | Filter system, recipe suggestions, responsive design |
| 6    | Arrays & Objects         | ✅ Complete | Dynamic recipe arrays, grid display, multi-filter, sorting, random recipe, real images |
| 7    | API Integration          | ⏳ Planned  | Real recipe data, search, caching                    |

---

## ✨ Current Features (Week 5)

- **Responsive Filter System:** Complete filtering interface for diets, cuisines, cooking time, and ingredients
- **Smart Recipe Suggestions:** Conditional logic provides personalized recipe recommendations
- **Interactive UI:** Dynamic recipe cards with smooth CSS animations
- **Mobile-First Design:** Fully responsive from 320px to 1600px+ screens
- **Beginner-Friendly Code:** Well-commented JavaScript focusing on functions and conditionals

---

## 📅 Week 6: Arrays & Objects

### Week 6 Features (Now Live)

- **Recipe arrays** for storing multiple recipes
- **Dynamic grid display** of all recipes on page load
- **Multi-filter system:** Combine diet, cuisine, time, and ingredient filters
- **Sorting:** Sort recipes by cooking time, popularity, price, or ingredient count
- **Random Recipe button:** Instantly show a random recipe
- **Real food images:** Each recipe card displays a real Unsplash photo
- **Responsive grid UI:** Modern, mobile-friendly layout
- **Empty state handling:** Friendly message when no recipes match filters

---

## 📅 Week 7: API Integration

- **Spoonacular API integration** for real recipe data
- **Loading states** and error handling for API requests
- **Local storage caching** for faster repeat searches
- **Search functionality** for user-driven recipe discovery
- **Improved user feedback** for API-driven results

---

## 🛠️ Technology Stack

- **HTML5:** Semantic markup with accessibility considerations
- **CSS3:** Modern styling with Flexbox, CSS Grid, and custom properties
- **Vanilla JavaScript:** Functions, conditionals, DOM manipulation, and event handling
- **Future Integration:** Spoonacular API (Week 7), TypeScript (Week 8)

---

### ✅ Learning Objectives Completed

#### JavaScript Functions

- [x] How to structure code in reusable functions
- [x] Function parameters and return values
- [x] Code organization and modularity

#### Conditional Statements

- [x] if/else statements for decision making
- [x] Ternary operators for concise conditions
- [x] Multiple condition checking with logical operators
- [x] Priority-based filtering logic

#### DOM Manipulation

- [x] Element selection with getElementById() and querySelector()
- [x] Dynamic content updates with innerHTML/textContent
- [x] CSS class manipulation for styling changes
- [x] Template literals for HTML generation

#### User Interaction

- [x] Event listeners for button clicks and form changes
- [x] Form data collection and processing
- [x] User feedback through message display
- [x] Filter reset functionality

---

## 💻 Code Quality Standards

- [x] **Clean Function Architecture:** Modular, reusable functions
- [x] **Readable Code:** Extensive comments explaining concepts for beginners
- [x] **Error Handling:** Graceful handling of no-filter selections
- [x] **Separation of Concerns:** HTML structure, CSS styling, JS logic clearly separated
- [x] **Scalable Structure:** Ready for Week 6 arrays and Week 7 API integration

## 📱 Responsive Design

The app works perfectly on all screen sizes:

- **📱 Mobile (320px+):** Stacked layout, full-width buttons
- **📲 Tablet (577px+):** Improved spacing and layout
- **💻 Desktop (993px+):** Multi-column filter layout
- **🖥️ Large screens (1600px+):** Enhanced spacin

## 🎨 Design System

### Colors

- **Primary Blue:** `#0018A4` (main theme, buttons, borders)
- **Pink:** `#FF6589` (accent, selected states, main action buttons)
- **Light Pink:** `#FFECEA` (backgrounds, hover states)
- **Mint:** `#CCFFE2` (success, sort-by, hover)
- **White:** `#FFFFFF` (background, text)

#### Usage

- **Buttons:** Blue (default), Pink (selected), Mint (hover)
- **Sort By:** Mint for Cooking Time/Price, Pink for Popularity/Ingredients
- **Messages:** Mint (success), Light Pink (error)
- **Cards:** White background, blue border, pink hover

### Typography

- **Font Family:** 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Headers:** Bold, large sizes (2rem+)
- **Body:** Regular weight, readable
- **Buttons:** Uppercase, letter-spacing for emphasis

### Layout

- **Container:** Max-width 1200px (1400px ultra-wide), centered
- **Grid:** Responsive grid for filters and recipe cards
- **Cards:** Rounded corners (15px), blue border, subtle shadow, pink hover
- **Buttons:** Pill-shaped (25px border-radius), large padding, responsive width

### Component Styles

- **Dropdowns:** Rounded, blue border, mint/pink focus
- **Filter Options:** Blue border, white background, pink/mint selected
- **Order Direction Buttons:** Blue background, white text, pink/mint selected/hover
- **Action Buttons:** Pink background, white text, blue selected, mint hover
- **Messages:** Mint for success, light pink for error, rounded corners

---

## 🎮 How to Use the App

### Step 1: Select Your Preferences

Choose from any of these filter categories:

**🥗 Dietary Preferences:**

- Vegan
- Vegetarian
- Gluten-free
- Dairy-free
- Any Diet

**🌍 Cuisine Types:**

- Mediterranean
- Middle Eastern
- Asian
- Italian
- Mexican
- Any Cuisine

**⏰ Cooking Time:**

- Under 15 min
- 15-30 min
- 30-60 min
- Over 60 min
- Any Time

**🥄 Number of Ingredients:**

- Under 5 ingredients
- 6-10 ingredients
- 11-15 ingredients
- Over 16 ingredients
- Any Amount

**📊 Sort By:**

- Cooking Time
- Popularity
- Price per Serving
- Number of Ingredients

### Step 2: Find Your Recipe

1. Select at least one filter from any category
2. Click the **"Find My Recipe"** button
3. See your personalized recipe suggestion!

### Step 3: Start Over

- Click **"Clear All Filters"** to reset and try again
