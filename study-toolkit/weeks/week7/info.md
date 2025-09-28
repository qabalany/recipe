

After this week, you'll also do your second code review. As last time, you decide in your team who reviews whose code.


---

## 📝 What you’ll be doing

Instead of relying on static mock data, you will:

- Fetch real recipes from Spoonacular’s API (/recipes/random).
- Dynamically update the UI with the fetched recipes.
- Handle API limits (only 150 requests per day).
- Adjust filtering and sorting logic to match the new API response format.
- Deal with missing or inconsistent data (e.g., how dietary properties are structured).

---

## 📝 Project instructions

### How to get started

Sign up for an account with the Spoonacular API.
Begin with putting together the URL that you will fetch from. We will use the recipes/random endpoint. Example fetch of one recipe:

```js
const URL = `https://api.spoonacular.com/recipes/random?number=1&apiKey=${YOUR_API_KEY}`;
```

After you've fetched the data, a good idea is to log the data to the console and familiarise yourself with it. Compare the structure of the data to last week's mockup data. Will you need to change anything? In our example URL, we're only fetching one recipe. You can increase the number when you feel comfortable.

💡 Remember that Spoonacular has a daily quota of 150 requests. If you scroll to the bottom of this page, we created an exampleResponse with one recipe, that you can use if you hit your daily limit.

Another idea would be to cache the data by storing the fetched recipes in localStorage. Something like:

```js
localStorage.setItem("recipes", JSON.stringify(fetchedRecipes));
const storedRecipes = localStorage.getItem("recipes");
```

...and then make a conditional statement to check if you have stored recipes, use them, otherwise fetch recipes and use them.

Once you've familiarised yourself with the data structure, it's time to get real! Loop through the recipes and display them on your page. Check so that all your filters/sorting options work as they should and continue to develop this recipe library.

---

## ✅ Requirements

Apart from the requirements from previous weeks, you should:

- Fetch real recipe data from Spoonacular's recipes/random endpoint
- Display dynamic recipe cards based on the API data
- Adapt filtering & sorting to match the API response format
- Show a useful message to the user in case the daily quota has been reached

---

## 🚀 Stretch goals

- Make your filters and sorting options work together so that the user, for example, can filter on vegetarian & popular recipes or Italian vegan recipes
- Implement local storage caching to reduce API requests
- Show a loading state while fetching data
- Allow users to search for specific recipe names or ingredients
- Allow users to save/like recipes and store them in local storage. This includes adding a heart button to the recipe card and adding a "View favourites" button that only shows favourite recipes.
- Implement pagination for large results or infinite scrolling (e.g. fetching more recipes when the user has reached the bottom)

---

## 🧪 Example Response

```js
const exampleResponse = {
  recipes: [
    {
      id: 644861,
      image: "https://img.spoonacular.com/recipes/644861-556x370.jpg",
      imageType: "jpg",
      title: "Gluten Free Yellow Cake And Cupcakes",
      readyInMinutes: 45,
      servings: 24,
      sourceUrl:
        "https://www.foodista.com/recipe/4BMVR7W2/gluten-free-yellow-cake-and-cupcakes",
      vegetarian: false,
      vegan: false,
      glutenFree: true,
      dairyFree: false,
      veryHealthy: false,
      cheap: false,
      veryPopular: false,
      sustainable: false,
      lowFodmap: true,
      weightWatcherSmartPoints: 12,
      gaps: "no",
      preparationMinutes: null,
      cookingMinutes: null,
      aggregateLikes: 7,
      healthScore: 0,
      creditsText: "Foodista.com – The Cooking Encyclopedia Everyone Can Edit",
      license: "CC BY 3.0",
      sourceName: "Foodista",
      pricePerServing: 54.16,
      extendedIngredients: [
        { name: "coconut flour" },
        { name: "tapioca flour" },
        { name: "salt" },
      ],
      summary:
        'Gluten Free Yellow Cake And Cupcakes might be just the <b>American</b> recipe you are searching for. This gluten free and fodmap friendly recipe serves 24 and costs <b>54 cents per serving</b>. This dessert has <b>265 calories</b>, <b>2g of protein</b>, and <b>18g of fat</b> per serving. 7 people were glad they tried this recipe. This recipe from Foodista requires veganaise, baking powder, milk alternative, and baking soda. From preparation to the plate, this recipe takes approximately <b>45 minutes</b>. Overall, this recipe earns an <b>improvable spoonacular score of 10%</b>. Similar recipes include <a href="https://spoonacular.com/recipes/gluten-free-yellow-cupcakes-357200">Gluten-Free Yellow Cupcakes</a>, <a href="https://spoonacular.com/recipes/gluten-free-yellow-cake-562660">Gluten Free Yellow Cake</a>, and <a href="https://spoonacular.com/recipes/gluten-free-yellow-banana-cake-728994">Gluten Free Yellow Banana Cake</a>.',
      cuisines: ["American"],
      dishTypes: ["dessert"],
      diets: ["gluten free", "fodmap friendly"],
      occasions: [],
      instructions:
        "Preheat oven to 350 degrees. Grease two 8 or 9 inch round cake pans and sprinkle with tapioca flour if youre making a layer cake. Otherwise, line a muffin tin with baking cups.\nMix together the coconut flour, tapioca flour, salt, xanthan gum, baking soda, and baking powder. Set aside.\nBeat the eggs, sugar, and mayonnaise until fluffy.\nThen slowly add the vanilla, flour mixture, and milk. Alternating between the flour and milk to make a nice fluffy cake. Note- I usually use just barely under 3/4 C of the milk alternative.\nPour the batter into the greased cake pans or fill the baking cups 3/4 full (makes 24 cupcakes).\nBake for 20-25 minutes for the cakes or 12-15 minutes for the cupcakes. Cakes are done when they are nicely browned and spring back when lightly touched or when a toothpick inserted in center comes out clean. Let cool completely before icing.\nFor The Icing:\nBring a small saucepan of water to a boil. Place a heatproof bowl over the saucepan (make sure the water isnt touching the bottom) and add the chocolate and butter.\nStir until melted. Then, add the remaining ingredients.\nPlace uncovered in freezer for 15 minutes.\nBeat with hand mixer until light and fluffy. If its too runny, place back in freezer a few minutes and repeat process until the icing is a good consistency.",
      analyzedInstructions: [
        {
          name: "",
          steps: [
            {
              number: 1,
              step: "Preheat oven to 350 degrees. Grease two 8 or 9 inch round cake pans and sprinkle with tapioca flour if youre making a layer cake. Otherwise, line a muffin tin with baking cups.",
            },
            {
              number: 2,
              step: "Mix together the coconut flour, tapioca flour, salt, xanthan gum, baking soda, and baking powder. Set aside.",
            },
            {
              number: 3,
              step: "Beat the eggs, sugar, and mayonnaise until fluffy.",
            },
          ],
        },
      ],
      originalId: null,
      spoonacularScore: 11.655736923217773,
      spoonacularSourceUrl:
        "https://spoonacular.com/gluten-free-yellow-cake-and-cupcakes-644861",
    },
  ],
};
```
