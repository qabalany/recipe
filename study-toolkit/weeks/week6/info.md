
💡 Here is an example of how it can look like after this week: [Demo](https://recipe-demo-part-2.netlify.app/)
If you scroll to the bottom of this page, you will find an array of mockup recipes you can use this week.

---

## 📝 Project instructions

Last week, you built the foundation for your Recipe Library App, setting up the HTML structure and handling basic user selections. This week, it's time to make things more dynamic! You'll start working with arrays, objects, and loops to display real recipes and allow users to filter and sort them based on their selections.

---

### By the end of the week, a user should be able to:

- filter amongst the recipes in the array
- sort the recipes in the array
- get a random recipe from the array

---

## ✅ Requirements

- Display all of the recipes (and their information) in the array when the website is loaded (using JavaScript)
- Be able to filter the recipes based on at least one of the following filters: cuisine, diets, cooking time and amount of ingredients and update the results in the DOM. Please push yourself to do more though 💪
- Be able to sort on one property, and update the results in the DOM, e.g.
  - from most to least ingredients and vice versa
  - from longest to shortest cooking time and vice versa
- Feature a button that selects a random recipe, and your page should display the selected item
- Have an empty state, e.g. if there are no recipes matching the filter - show a meaningful message to the user
- Should be responsive and look good on devices from 320px width up to at least 1600px.

---

## 🛠️ Tips & tricks

Before coding, ask yourself:

- How will you loop through the recipes to display them on the page?
- Stretch goal: What happens if multiple filters are selected at the same time?
- How will you structure your functions to handle sorting and filtering separately?
- How will you ensure the UI updates when users change filters or sorting?

---

## 🧪 Mockup data

PS. The image is just a placeholder image, so feel free to change it to another one you can access. Also, feel free to add more recipes to this array. Just don't spend too much time on it because next week, we will get some real recipes from an API 🚀

```js
const recipes = [
  {
    id: 1,
    title: "Vegan Lentil Soup",
    image: "./chicken.webp",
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
      "salt",
    ],
    pricePerServing: 2.5,
    popularity: 85,
  },
  {
    id: 2,
    title: "Vegetarian Pesto Pasta",
    image: "./chicken.webp",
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
      "black pepper",
    ],
    pricePerServing: 3.0,
    popularity: 92,
  },
  {
    id: 3,
    title: "Gluten-Free Chicken Stir-Fry",
    image: "./chicken.webp",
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
      "rice",
    ],
    pricePerServing: 4.0,
    popularity: 78,
  },
  {
    id: 4,
    title: "Dairy-Free Tacos",
    image: "./chicken.webp",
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
      "avocado",
    ],
    pricePerServing: 2.8,
    popularity: 88,
  },
  {
    id: 5,
    title: "Middle Eastern Hummus",
    image: "./chicken.webp",
    readyInMinutes: 10,
    servings: 4,
    sourceUrl: "https://example.com/middle-eastern-hummus",
    diets: ["vegan", "gluten-free"],
    cuisine: "Middle Eastern",
    ingredients: ["chickpeas", "tahini", "garlic", "lemon juice", "olive oil"],
    pricePerServing: 1.5,
    popularity: 95,
  },
  {
    id: 6,
    title: "Quick Avocado Toast",
    image: "./chicken.webp",
    readyInMinutes: 5,
    servings: 1,
    sourceUrl: "https://example.com/quick-avocado-toast",
    diets: ["vegan"],
    cuisine: "Mediterranean",
    ingredients: ["bread", "avocado", "lemon juice", "salt"],
    pricePerServing: 2.0,
    popularity: 90,
  },
  {
    id: 7,
    title: "Beef Stew",
    image: "./chicken.webp",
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
      "mushrooms",
    ],
    pricePerServing: 5.5,
    popularity: 80,
  },
];
```
