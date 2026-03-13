const { Client } = require("../dist/index")
const { config } = require("dotenv")
config()
const client = new Client()
client.on("ready", user => {
    client.joinPlanet("42732611667230721", "Qyd6KO28").catch(e => console.log("Sudah ada"))
})

client.login(process.env.token)