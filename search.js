document.addEventListener("DOMContentLoaded", () => {
    const MenuInput = document.getElementById("MenuInput");
    const getMenuData = document.getElementById("getMenuData");
    const result = document.getElementById("result");
    const errorDiv = document.getElementById("error");

    getMenuData.addEventListener("click", async () => {
        result.style.display = "none";
        errorDiv.textContent = "";

        const menu = MenuInput.value.trim().toLowerCase();

        if (!menu) {
            errorDiv.textContent = "Please enter a menu name..!";
            return;
        }

        const url = "http://localhost:3000/recipes";

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Failed to fetch recipes");
            }

            const data = await response.json();

            const recipe = data.find(
                (item) => item.name.toLowerCase() === menu
            );

            if (!recipe) {
                errorDiv.textContent = "Recipe not found!";
                return;
            }

            result.innerHTML = `
                <div class="recipe-card">
                    <img src="${recipe.image}" class="recipe-img" alt="recipe">
                    <div class="card-body">
                        <h5 class="card-title">Name: ${recipe.name}</h5>
                        <p>Category: ${recipe.category}</p>
                        <p>Rating: ${recipe.rating}</p>
                        <p>Ingredients: ${recipe.ingredients.join(", ")}</p>
                        <button class="save-btn" onclick='saveRecipe(${JSON.stringify(recipe)})'>
                            Save
                        </button>
                    </div>
                </div>
            `;

            result.style.display = "block";

        } catch (error) {
            result.style.display = "none";
            errorDiv.textContent = `Error: ${error.message}`;
        }
    });
});
