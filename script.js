const searchBox= document.querySelector('.searchBox');
const searchBtn= document.querySelector('.searchBtn');
const recipeContainer= document.querySelector('.recipeContainer');

const fetchRecipes=  async (query) => {
    try {
        
        const data= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        const response= await data.json();
        response.meals.forEach((meal) => {
            const recipeDiv= document.createElement('div');
            recipeDiv.classList.add('recipe');
            recipeDiv.innerHTML= `
                <h3>${meal.strMeal}</h3>
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <p>Category: ${meal.strCategory}</p>
                <p>Area: ${meal.strArea}</p>
                <p>${meal.strInstructions}</p>
            `;
            recipeContainer.appendChild(recipeDiv);

        });
    } catch (error) {
        console.error('Error fetching recipes:', error);
    }
};
searchBtn.addEventListener('click',  (e) => {
    e.preventDefault()
    const searchInput= searchBox.value.trim();
    fetchRecipes(searchInput);
    //console.log('Search button clicked');
});