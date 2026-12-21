const path = require("node:path")
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true })
const app = require('./src/app')
const connectDB = require('./src/config/database')

connectDB()

const port = Number(process.env.PORT || 3000)
app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`)
})
