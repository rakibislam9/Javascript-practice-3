const loadDrinks = (searchText = "a") => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then(res => res.json())
    .then(data => displayDrinks(data.drinks ? data.drinks.slice(0, 8) : []))
    .catch(err => console.error(err));
};

window.onload = () => loadDrinks();


const handleSearch = () => {
  const searchText = document.getElementById("searchInput").value.trim();
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then(res => res.json())
    .then(data => {
      if (!data.drinks) {
        document.getElementById("drink-container").innerHTML =
          `<h2 class="not-found">❌ No Drinks Found</h2>`;
      } else {
        console.log(data.drink)
        displayDrinks(data.drinks.slice(0, 8));
      }
    });
};


const displayDrinks = (drinks) => {
  const container = document.getElementById("drink-container");
  container.innerHTML = "";

  drinks.forEach(drink => {
    const div = document.createElement("div");
    div.classList.add("drink-card");

    div.innerHTML = `
      <img src="${drink.strDrinkThumb}" width="150">
      <h3>${drink.strDrink}</h3>
      <p>${drink.strCategory}</p>
      <p>${drink.strInstructions.slice(0, 15)}...</p>
      <button onclick="addToGroup('${drink.strDrink}')">Add to Cart</button>
      <button onclick="showDetails('${drink.idDrink}')">Details</button>
    `;
    container.appendChild(div);
  });
};


let group = [];

const addToGroup = (drinkName) => {
  if (group.includes(drinkName)) {
    alert("Already added!");
    return;
  }
  if (group.length == 7) {
    alert("❌ You can't add more than 7 drinks!");
    return;
  }

  group.push(drinkName);
  displayGroup();
};

const displayGroup = () => {
  const list = document.getElementById("group-list");
  const count = document.getElementById("group-count");

  list.innerHTML = "";

  group.forEach((drink, index) => {
    const li = document.createElement("li");
    li.classList.add("group-item");

    li.innerHTML = `
      <div class="group-card">
        <div class="group-number">${index + 1}</div>
        <img src="${drink.strDrinkThumb}" width="150" alt="${drink.strDrink}" class="group-img">
        <p class="group-name">${drink.strDrink}</p>
      </div>
    `;
    list.appendChild(li);
  });

  count.textContent = group.length;
};



const showDetails = (id) => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
      const drink = data.drinks[0];
      const modal = document.getElementById("modal");
      const content = document.getElementById("modal-content");

      content.innerHTML = `
        <img src="${drink.strDrinkThumb}" width="150">
        <h2>${drink.strDrink}</h2>
        <p><b>Category:</b> ${drink.strCategory}</p>
        <p><b>Glass:</b> ${drink.strGlass}</p>
        <p><b>Instructions:</b> ${drink.strInstructions}</p>
        <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
        <p><b>Tags:</b> ${drink.strTags || "None"}</p>
        <button onclick="closeModal()">Close</button>
      `;
      modal.style.display = "flex";
    });
};

const closeModal = () => {
  document.getElementById("modal").style.display = "none";
};
