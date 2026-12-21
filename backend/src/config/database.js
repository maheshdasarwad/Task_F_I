const mongoose = require('mongoose')

async function ConnectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
    } catch (error) {
        console.error("Database connection failed.", { type: error.name, code: error.code })
        return
    }

    const connection = mongoose.connection
    // The seed host can differ from the server that answered the connection check.
    const server = await connection.db.command({ hello: 1 }).catch(() => null)
    const host = server?.me || connection.host
    const hostname = host?.replace(/:\d+$/, "").toLowerCase()
    const databaseType = hostname?.endsWith(".mongodb.net")
        ? "MongoDB Atlas"
        : ["localhost", "127.0.0.1", "::1", "[::1]"].includes(hostname)
            ? "Local MongoDB"
            : "MongoDB"

    console.log(`Connected to ${databaseType} successfully.`)
    console.log("Database Host:", host)
    console.log("Database Name:", connection.name)
    console.log("Connection Status:", connection.readyState === 1 ? "Connected" : "Disconnected")
}

module.exports = ConnectDB;
