import sqlite3 from "sqlite3"
import express from "express"
import cors from "cors"

const PORT = 5001

const app = express()

app.use(cors())

app.use(express.json())

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`)
})

const db = new sqlite3.Database("MinecraftRPG1.db", (error) => {
// const db = new sqlite3.Database("MinecraftRPG2.db", (error) => {
  if (error) {
    console.log("SQLite:", error.message)
  }
  else {
    console.log("SQLite: +")
  }
})

app.get("/api/players", (request, response) => {
  const { id } = request.query

  const idArray = id.split(",")
  
  const query = `
    SELECT
      *
    FROM
      Player
    WHERE
      id
    IN
      (${idArray.map(() => "?").join(",")})
  `

  db.all(query, idArray, (error, data) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json(data)
    }
  })
})

app.get("/api/mobs", (request, response) => {
  const { id } = request.query

  const idArray = id.split(",")
  
  const query = `
    SELECT
      *
    FROM
      Mob
    WHERE
      id
    IN
      (${idArray.map(() => "?").join(",")})
  `

  db.all(query, idArray, (error, data) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json(data)
    }
  })
})

app.get("/api/weapons", (request, response) => {
  const { id } = request.query

  const idArray = id.split(",")
  
  const query = `
    SELECT
      *
    FROM
      Weapon
    WHERE
      id
    IN
      (${idArray.map(() => "?").join(",")})
  `

  db.all(query, idArray, (error, data) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json(data)
    }
  })
})

app.get("/api/foods", (request, response) => {
  const { id } = request.query

  const idArray = id.split(",")
  
  const query = `
    SELECT
      *
    FROM
      Food
    WHERE
      id
    IN
      (${idArray.map(() => "?").join(",")})
  `

  db.all(query, idArray, (error, data) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json(data)
    }
  })
})

app.post("/api/updateHealthCurrentPlayer", (request, response) => {
  const { id, healthCurrent } = request.body
  
  const query = `
    UPDATE
      Player
    SET
      healthCurrent = ?
    WHERE
      id = ?
  `

  db.run(query, [healthCurrent, id], (error) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json("SQLite: +")
    }
  })
})

app.post("/api/updateHealthCurrentMob", (request, response) => {
  const { id, healthCurrent } = request.body
  
  const query = `
    UPDATE
      Mob
    SET
      healthCurrent = ?
    WHERE
      id = ?
  `

  db.run(query, [healthCurrent, id], (error) => {
    if (error) {
      console.log("SQLite:", error.message)
      response.status(500).json("SQLite: -")
    }
    else {
      response.json("SQLite: +")
    }
  })
})