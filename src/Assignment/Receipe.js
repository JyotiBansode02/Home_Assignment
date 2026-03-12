import React, { useState } from 'react';

const Receipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [formData, setFormData] = useState({ title: '', ingredients: '', instructions: '' });

  const handleAddRecipe = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.ingredients || !formData.instructions) return;

    // Create a new recipe with a unique ID
    const newRecipe = { ...formData, id: Date.now() };
    setRecipes([...recipes, newRecipe]);
    
    // Reset form
    setFormData({ title: '', ingredients: '', instructions: '' });
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>📖 My Recipe Book</h1>

      {/* 1. Form to Add Recipes */}
      <form onSubmit={handleAddRecipe} style={{ marginBottom: '30px' }}>
        <input 
          type="text" placeholder="Recipe Name" required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        /><br />
        <textarea 
          placeholder="Ingredients (comma separated)" required
          value={formData.ingredients}
          onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
        /><br />
        <textarea 
          placeholder="Instructions" required
          value={formData.instructions}
          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
        /><br />
        <button type="submit">Add Recipe</button>
      </form>

      {/* 2. View All Recipes */}
      <div>
        <h2>All Recipes ({recipes.length})</h2>
        {recipes.length === 0 ? <p>No recipes added yet.</p> : (
          recipes.map((recipe) => (
            <div key={recipe.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px' }}>
              <h3>{recipe.title}</h3>
              <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
              <p><strong>Steps:</strong> {recipe.instructions}</p>
              
              {/* 3. Delete Recipe */}
              <button 
                onClick={() => deleteRecipe(recipe.id)}
                style={{ backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Receipe;
