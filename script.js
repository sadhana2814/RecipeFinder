let URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
let heading=document.querySelector("h2");
let recipeForm=document.querySelector("#recipeForm");
let searchInput=document.querySelector("#searchInput");
let searchBtn=document.querySelector("#searchBtn");
let msg=document.querySelector("#message");
let recipeDetails = document.querySelector("#recipeDetails");
let recipeContainer=document.querySelector("#recipeContainer");
let favouriteContainer=document.querySelector("#favouriteContainer");
let allRecipes=[];
let favourite=[];
async function getRecipes(searchValue){
    try{
    let response=await fetch(URL+encodeURIComponent(searchValue));
       // let response=await //fetch(URL+searchValue);
        if(!response.ok){
            throw new Error("Failed to fetch recipe");
        }
        let data=await response.json();
        allRecipes = data.meals || [];
        showRecipes(allRecipes);
        //msg.innerText="";
    }
    catch(error){
    msg.innerText=error.message;
        console.log(error.message);
    }
    finally{
        console.log("Fetch operation completed");
    }
}

function showFavourites(){
    favouriteContainer.innerHTML="";
    favourite.forEach((item)=>{
        let card2=document.createElement("div");
        let name=document.createElement("h3");
        name.innerText=item.strMeal;
        let img2=document.createElement("img");
        img2.src=item.strMealThumb;
           let      btn2=document.createElement("button");
   btn2.innerText="Remove";
        card2.appendChild(name);
        card2.appendChild(img2);
        card2.appendChild(btn2);
        favouriteContainer.appendChild(card2);
        btn2.addEventListener("click",()=>{
            favourite=favourite.filter((fav)=>{
                return fav.idMeal!==item.idMeal;    
            })
            showFavourites();
            saveFavourites();
        });
    })
}
function saveFavourites(){  localStorage.setItem("favourites",JSON.stringify(favourite));
}
function loadFavourites(){
   let result=localStorage.getItem("favourites");
   favourite=JSON.parse(result) || [];
   showFavourites();
}

function showRecipes(recipes){
recipeContainer.innerHTML="";
if(recipes.length===0){
    msg.innerText="No recipe found";
    return;
}
msg.innerText = "";
    recipes.forEach((recipe)=>{
        let card=document.createElement("div");
        let img=document.createElement("img");
        img.src=recipe.strMealThumb;
   let title=document.createElement("h3");
   title.innerText=recipe.strMeal;
   let category=document.createElement("p");
   category.innerText=recipe.strCategory;
   let btn=document.createElement("button");
   btn.innerText="Add to favourite";
   card.appendChild(img);
   card.appendChild(title);
   card.appendChild(category);
   card.appendChild(btn);
   recipeContainer.appendChild(card);


card.addEventListener("click",()=>{
recipeDetails.innerHTML = "";
    let recipeName=document.createElement("h3");
    recipeName.innerText=recipe.strMeal;
    let category=document.createElement("p");
   category.innerText=recipe.strCategory;
   let country=document.createElement("p");
   country.innerText=recipe.strArea;
   let instructions=document.createElement("p");
   instructions.innerText=recipe.strInstructions;
  recipeDetails.appendChild(recipeName);
   recipeDetails.appendChild(category);
   recipeDetails.appendChild(country);
   recipeDetails.appendChild(instructions);
 });  
   btn.addEventListener("click",(event)=>{
       event.stopPropagation();
       let exists=favourite.some((item)=>{
           return item.idMeal===recipe.idMeal;
       });
       if(exists){
           msg.innerText="Already in favourites.";
       }
       else{
          favourite.push(recipe);
          showFavourites();
          saveFavourites();
          msg.innerText="Added to favourites!";
       }
   })
})
}
recipeForm.addEventListener("submit",(e)=>{
    e.preventDefault();
   let searchValue=searchInput.value.trim();
   if(searchValue===""){
       msg.innerText="Please enter a recipe name";
       return;
   }  
   msg.innerText="Recipes loading...";
   getRecipes(searchValue);
});
loadFavourites();