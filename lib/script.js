//array of chocolates
let chocs = [
  {
    chocName: "Plain Milk",
    description: "Smooth milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "lib/images/plain_milk.jpg",
  },
  {
    chocName: "Plain Dark",
    description: "Dark chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "lib/images/plain_dark.jpg",
  },
  {
    chocName: "Bailey's Cup",
    description: "Dark chocolate with Bailey's Cream Filling",
    calories: 100,
    ingredients: "Cocoa butter, Milk, Cream, baileys",
    img: "lib/images/baileys_cup.jpg",
  },
  {
    chocName: "Cappuccino Cup",
    description: "Dark chocolatewith Cappuccino style cream filling",
    calories: 120,
    ingredients: "Cocoa butter, Milk, Cream, Cappuccino fondant",
    img: "lib/images/cappuccino_cup.jpg",
  },
  {
    chocName: "Nutter Butter",
    description: "Dark chocolate with peanut butter",
    calories: 190,
    ingredients: "Cocoa butter, Milk, Cream, peanut butter",
    img: "lib/images/nutter_butter.jpg",
  },
  {
    chocName: "Orange Fondant",
    description: "Dark chocolate folded with orange fondant",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, orange peel, orange fondant",
    img: "lib/images/orange_fondant.jpg",
  },
  {
    chocName: "Pistachio Cup",
    description: "Dark chocolate with nuggets of pistachio",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, chunks of pistachio nut",
    img: "lib/images/pistachio_diamond.jpg",
  },
  {
    chocName: "Rum Barrel",
    description: "Dark chocolate with a decadent rum filling",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, rum paste and rum flavourings",
    img: "lib/images/rum_barrel.jpg",
  },
  {
    chocName: "Toffee Crunch",
    description: "Dark chocolate with brittle toffee candy",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, toffee",
    img: "lib/images/toffee_crunch.jpg",
  },
  {
    chocName: "Plain Supreme",
    description: "Dark chocolate with slivers of milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "lib/images/plain_hybrid.jpg",
  },
];

//init content toggle
contentVisible = true;

//free sample function
const freeSample = function()
{
  $(".card").css("background-color", "wheat");
  let chocNum = Math.floor(1 + (Math.random() * 10))
  let ticketNum = Math.floor(1 + (Math.random() * 50))
  let randomChoc = $(`#card${chocNum}`);

  console.log(chocNum);

  randomChoc.css("background-color", "yellow");
  alert("Here is your ticket number to claim the hightlighted chocolate:\n" + ticketNum);
  return;
}

//toggle content
const toggleInfo = function()
{
  let paragraphs = $("p")
  switch(contentVisible)
  {
    case true:
      paragraphs.css("visibility", "hidden");
      contentVisible = false;
      break;
    case false:
      paragraphs.css("visibility", "visible");
      contentVisible = true;
      break;
  }
}

//document ready
$(document).ready((function()
{
    console.log("doc ready");
    //init cards function
    const initCards = function()
    {
      let index = 1;
      chocs.forEach((chocolate) => 
      {
        //get each item in card respective to chocolate
        let img = $(`#chocImg${index}`);
        let title = $(`#chocTitle${index}`);
        let calories = $(`#chocCalories${index}`);
        let desc = $(`#chocDescription${index}`);
        let ingredients = $(`#chocIngredients${index}`);

        img.attr('src', chocolate["img"]);
        title.text(chocolate["chocName"]);
        calories.text(`Calories: ${chocolate["calories"]}`);
        desc.text(chocolate["description"]);
        ingredients.text(`Ingredients: ${chocolate["ingredients"]}`);
        index++;
      });
      return
    };

    //build page
    initCards();
}()));