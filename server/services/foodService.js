async function searchFood(query)
{
    const url=`https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(query)}&pageSize=10&dataType=Foundation,SR%20Legacy&api_key=${process.env.FDA_API_KEY}`;
    const response=await fetch(url);
    if(!response.ok)
    {
        throw new Error(`USDA request failed with status ${response.status}`);
    }
    const data=await response.json();

    return (data.foods??[]).map(food=>({
        fdcId: food.fdcId,
        description: food.description,
        // Foundation foods list energy under 2048/2047 instead of 1008
        calories: getNutrient(food, [1008, 2048, 2047]),
        protein: getNutrient(food, [1003]),
        carbs: getNutrient(food, [1005]),
        fat: getNutrient(food, [1004]),
        sugar: getNutrient(food, [2000, 1063]),
    }));
}

// Returns the value of the first id in the list that the food has, or 0
function getNutrient(food, ids)
{
    const nutrients=food.foodNutrients??[];
    for(const id of ids)
    {
        const nutrient=nutrients.find(n=>n.nutrientId===id);
        if(nutrient) return nutrient.value;
    }
    return 0;
}

module.exports={ searchFood };