"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const [clk, setClk] = useState(false);

  const getRecipes = async () => {
    if (!search) return;

    setClk(true);

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    const data = await response.json();
    setMeals(data.meals || []);
  };

  const getIngredients = (meal) => {
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];

      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${measure ? measure : ""} ${ingredient}`);
      } else {
        break;
      }
    }

    return ingredients;
  };

  return (
    <div>
      <div className="navbar">
        <h2>Recipe App</h2>
      </div>
      <div>
        <div className="inp">
          <input
            type="text"
            placeholder="Tarifler Burada"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={getRecipes}>Ara</button>
        </div>
        <div className="box">
          {meals.length > 0 ? (
            meals.map((meal) => (
              <div className="card" key={meal.idMeal}>
                <h3>{meal.strMeal}</h3>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <p>
                  {meal.strArea} - {meal.strCategory}
                </p>
                <ul
                  style={{
                    textAlign: "left",
                    maxWidth: "300px",
                    margin: "0 auto",
                  }}
                >
                  {getIngredients(meal).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : clk ? (
            <p className="nores">Sonuç bulunamadı</p>
          ) : null}
        </div>
        <div className="foot"></div>
      </div>
    </div>
  );
}
