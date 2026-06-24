import React, { useState } from 'react';
import "./index.css"; // Importing external stylesheet

const RecipeSearch = () => {
  const [ingredients, setIngredients] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  // Replace with your actual Spoonacular API key
  const API_KEY = '94b71302ee684c8cb8e6031592199d7d';


  const handleSearch = async (e) => {
    e.preventDefault();
    if (!ingredients.trim()) return;

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const cleanIngredients = ingredients
        .split(',')
        .map((item) => item.trim())
        .join(',');

      const response = await fetch(
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${cleanIngredients}&number=6&apiKey=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch recipes. Please check your API key or network.');
      }

      const data = await response.json();
      setRecipes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h2>🍳 Fridge Raider: Ingredient Recipe Search</h2>
        <p>Enter the ingredients you have (separated by commas) to discover matching dishes.</p>
      </header>

      {/* Ingredient Filter Form */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="e.g., chicken, tomato, garlic"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button" disabled={loading}>
          {loading ? 'Searching...' : 'Find Recipes'}
        </button>
      </form>

      {/* 1. Loading State */}
      {loading && <div className="status-message">Searching the pantry... 🏪</div>}

      {/* 2. Error State */}
      {error && <div className="error-message">{error}</div>}

      {/* 3. Conditional Rendering Block */}
      {!loading && !error && searched && (
        <>
          {recipes.length === 0 ? (
            /* Case A: No Results Found */
            <div className="no-results">
              <h3>No recipes found 😕</h3>
              <p>Try matching standard ingredients or double-checking your spelling!</p>
            </div>
          ) : (
            /* Case B: Recipe Card Display Grid */
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <div key={recipe.id} className="recipe-card">
                  <img src={recipe.image} alt={recipe.title} className="card-image" />
                  <div className="card-body">
                    <h3 className="card-title">{recipe.title}</h3>
                    
                    <div className="meta-row">
                      <strong>Used Ingredients:</strong>
                      <span className="badge-used">{recipe.usedIngredientCount}</span>
                    </div>
                    
                    {recipe.missedIngredientCount > 0 && (
                      <div className="meta-row">
                        <strong>Missing Items:</strong>
                        <p className="missing-text">
                          {recipe.missedIngredients.map((ing) => ing.name).join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecipeSearch;