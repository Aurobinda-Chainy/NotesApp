const { Router } = require("express");

Router.get("/", (req,res)=>{
    res.json({
        message: "All Notes"
    });
});

Router.post("/",(req,res)=>{
    res.json({
        message: "create Note"
    });
});

Router.put("/:id",(req,res)=>{
    res.json({
        message:`update Note ${req.params.id} `
    });
});

Router.delete("/:id",(req,res)=>{
    res.json({
        message: `Delete Note ${req.params.id}`
    }); 
})

module.exports = Router;