async function loadRecipes() {
  const res = await fetch('/api/recipes');
  const data = await res.json();

  const container = document.getElementById("recipes");
  container.innerHTML = "";

  data.forEach(r => {
    container.innerHTML += `
      <div class="recipe">
        <h2>${r.name}</h2>
        <p><strong>Ingredients:</strong> ${r.ingredients.join(", ")}</p>
        <p><strong>Steps:</strong> ${r.steps}</p>
      </div>
    `;
  });
}

loadRecipes();
