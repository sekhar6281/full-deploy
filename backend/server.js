const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("YOUR_MONGODB_URL")

const NoteSchema = new mongoose.Schema({
    text:String
})

const Note = mongoose.model("Note",NoteSchema)

app.get("/notes",async(req,res)=>{
    const notes = await Note.find()
    res.json(notes)
})

app.post("/notes",async(req,res)=>{
    const note = new Note({text:req.body.text})
    await note.save()
    res.json(note)
})

app.delete("/notes/:id",async(req,res)=>{
    await Note.findByIdAndDelete(req.params.id)
    res.json("deleted")
})

app.listen(5000,()=>{
    console.log("server running")
})
