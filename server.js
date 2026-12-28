const express = require("express") //express euta library ho jasle HTTP server node js ko lagi banunu help garxa
const cors = require("cors") //cors = Cross Origin Resource sharing Browser le Javascript lai tyo page bahek aru origin bata aayeko response lai read garnu bata block garxa unless server le explicitly allow gardaina. cors() le chai tyo permission header halnu help garxa

const app = express() //initialize app object as the express by calling the express() constructor
app.use(cors()) //cors() ko middleware banayekok
app.use(express.json()) //express.json() ko middleware banayeko

app.get("/", (req, res) => {
    res.json({status : "server is runnning"})
}) //get method call gareko express library bata. yesle (req, res) ko handlere banauxa jasle status lai update garxa running xa vanera

app.post("/run", (req, res) => {
    const code = req.body.code
    console.log("Received code: ", code);

    if (!code ){
        return res.status(400).json({error : "no code received"})
    }
} )//post method call gareko express library bata. yesle /run vanne path ma kunai request aayo vane tesma vayeko handler (req, res) lai run garxa

app.listen(3001, () => {
    console.log("server is running at http://localhost:3001")
});//listen method le chai localhost:3001 server lai run garxa