const express = require('express');
const router  = express.Router();
const DB    = require('../DB/dbconnection');
const auth  = require('../middleware/auth');


router.get('/getData/:emp_id', auth, async (req, res) => {
    console.log("DATAA");
    
    try {
        const getQuery = "SELECT * FROM employees WHERE emp_id = $1";
        DB.query(getQuery, [req.params.emp_id], (err, result) => {
            if (err) {
                console.log("Get Error:", err);
                res.status(500).send(err);
            } else {
                console.log("Posted:", result.rows);
                res.send(result.rows);
            }
        });
    } catch (error) {
        console.error("Error Fetching Data:", error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.post('/sendData', async (req,res)=>{
    console.log("DATA");
    const {emp_id, emp_name,password,department} = req.body;
    try {
    const insert_query = "INSERT INTO employees (emp_id,emp_name,password,department) VALUES($1,$2,$3,$4)";
    DB.query(insert_query,[emp_id,emp_name,password,department],(err,result)=>{
        if (err) {
            console.log("Error",err);
            res.send(err);
        }else{
            console.log("Data Posted",result);
            res.send("Data Posted");
            res.json(result.rows);
            
        }
    })
    res.send("Send Data");
    } catch (error) {
        console.error("Error Insert To Data",error.message);
        res.status(401).send("Error")
    }

})

module.exports = router;