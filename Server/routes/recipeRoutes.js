const express = require('express')
const { addRecipe, getAllRecipe, getRecipeById, getRecipesbyUserid, savedRecipeById, getSavedRecipes } = require('../controllers/recipeController')
const AuthMiddleWare = require('../middlewares/auth')

const router = express.Router()

// add recipe
router.post('/addrecipe', AuthMiddleWare, addRecipe)

// get all recipe
router.get('/', getAllRecipe)

// get all saved recipes
router.get('/savedrecipe', getSavedRecipes)   // it was causing proble when placed at last so placed it here, now it works smoothly

// get particular recipe by id
router.get('/:id', getRecipeById)

// get user id specific recipes
router.get('/user/:id', getRecipesbyUserid)

// save recipe by id
router.post('/savedrecipe/:id', AuthMiddleWare, savedRecipeById)

module.exports = router