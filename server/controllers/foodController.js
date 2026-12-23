const connection = require('../services/foodService');

async function searchFood(req, res) {
    try{
        // A repeated ?query= arrives as an array, so only accept a single string
        const query = typeof req.query.query === 'string' ? req.query.query.trim() : '';
        if(!query)
        {
            return res.status(400).json({error: "Query parameter is required"});
        }
        const results = await connection.searchFood(query);
        res.json(results);
    
    } catch(error){
        console.log(error);
        res.status(500).json({error: "could not search food"});
    }
}

module.exports = { searchFood };