const Recipe = require('../models/Recipe.js')
const SavedRecipe = require('../models/SavedRecipe.js')

const addRecipe = async(req, res)=> {
    try {
        const {title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl} = req.body;
        const recipe = await Recipe.create({title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl, user: req.globalUser})

        res.json({message: "Recipe added successfully", recipe})

    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const getAllRecipe = async(req, res)=> {
    try {
        const recipes = await Recipe.find();

        res.json({message: "Recipes fetched successfully", recipes})

    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const getRecipeById = async(req, res)=> {
    try {
        const id = req.params.id;
        const recipe = await Recipe.findById(id);
        if(!recipe) return res.json({message: "Recipe not found"})

        res.json({message: "Recipe fetched successfully", recipe})
        
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const getRecipesbyUserid = async(req, res)=> {
    try {
        const userId = req.params.id;
        const recipes = await Recipe.find({user: userId});
        if(!recipes) return res.json({message: "Recipes not found"})

        res.json({message: "Recipes of user fetched successfully", recipes})
        
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const savedRecipeById = async(req, res)=> {
    try {
        const id = req.params.id;
        const recipe = await SavedRecipe.findOne({recipe: id});
        if(recipe) return res.json({message: "Recipe already saved"})

        const newRecipe = await SavedRecipe.create({recipe: id});

        res.json({message: "Recipe saved successfully", newRecipe})
        
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const getSavedRecipes = async(req, res)=> {
    try {
        const recipes = await SavedRecipe.find();

        res.json({message: "Saved recipes fetched successfully", recipes})
        
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

module.exports = { addRecipe, getAllRecipe, getRecipeById, getRecipesbyUserid, savedRecipeById, getSavedRecipes }