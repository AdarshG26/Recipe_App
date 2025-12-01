const mongoose = require('mongoose')

const savedRecipeSchema = new mongoose.Schema({
    recipe: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Recipe"
    }
})

const SavedRecipe = mongoose.model('Saved_Recipes', savedRecipeSchema)

module.exports = SavedRecipe