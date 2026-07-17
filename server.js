const express = require("express");
const fs = require("fs");

const app = express();

const PORT = 3000;

const file = "signatures.txt";


app.use(express.json());

app.use(express.static(__dirname));



// učitavanje potpisa

app.get("/signatures", (req, res) => {

    let number = 0;


    if (fs.existsSync(file)) {

        number = Number(fs.readFileSync(file, "utf8")) || 0;

    }


    res.json({
        signatures: number
    });

});



// dodavanje potpisa

app.post("/sign", (req, res) => {


    let number = 0;


    if (fs.existsSync(file)) {

        number = Number(fs.readFileSync(file, "utf8")) || 0;

    }


    number++;


    fs.writeFileSync(file, number.toString());


    res.json({

        signatures:number

    });


});




app.listen(PORT, () => {

    console.log("Server radi na http://localhost:" + PORT);

});