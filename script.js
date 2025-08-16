const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const searchInput = document.getElementById("search-input");
const recipesContainer = document.getElementById("recipes-container");
const recipeModal = document.getElementById("recipe-modal");
const closeModal = document.getElementById("close-modal");
const favoritesBtn = document.getElementById("favorites-btn");

let allRecipes = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


async function fetchRecipes(query) {
  const res = await fetch(API_URL + query);
  const data = await res.json();
  allRecipes = data.meals || [];
  displayRecipes(allRecipes);
}


function displayRecipes(recipes) {
  recipesContainer.innerHTML = "";
  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
      <h3>${recipe.strMeal}</h3>
      <span class="favorite" data-id="${recipe.idMeal}">
        ${favorites.includes(recipe.idMeal) ? "❤️" : "🤍"}
      </span>
    `;
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("favorite")) {
        toggleFavorite(recipe.idMeal);
        e.stopPropagation();
      } else {
        showRecipeDetails(recipe);
      }
    });
    recipesContainer.appendChild(card);
  });
}
 

function showRecipeDetails(recipe) {
  console.log("Instructions:", recipe.strInstructions);
  document.getElementById("recipe-title").textContent = recipe.strMeal;
  document.getElementById("recipe-image").src = recipe.strMealThumb;
  document.getElementById("recipe-instructions").textContent = recipe.strInstructions;
  
  const ingredientsList = document.getElementById("recipe-ingredients");
  ingredientsList.innerHTML = "";
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) {
      const li = document.createElement("li");
      li.textContent = `${ingredient} - ${measure}`;
      ingredientsList.appendChild(li);
    }
  }

  recipeModal.classList.remove("hidden");
}


closeModal.addEventListener("click", () => {
  recipeModal.classList.add("hidden");
});


function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(fav => fav !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayRecipes(allRecipes);
}


searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  if (query.length > 2) {
    fetchRecipes(query);
  }
});


favoritesBtn.addEventListener("click", () => {
  const favRecipes = allRecipes.filter(r => favorites.includes(r.idMeal));
  displayRecipes(favRecipes);
});
