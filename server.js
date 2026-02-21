const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
//middleware
app.use(express.json());
app.use(express.static("public"));
app.use(cors());
//MongoDB coonection 
mongoose.connect("mongodb://127.0.0.1:27017/notesDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
//schema
const noteSchema = new mongoose.Schema({
    title: String,
    content: String,
});
//model
const Note = mongoose.model("Note", noteSchema);
// routes
//Test route
app.get("/",(req, res) => {
    res.send("Notes Management System Running");
});
// get all notes
app.get("/notes", async (req, res)=> {
    const notes = await Note.find();
    res.json(notes);
});
//add new notes 
app.post("/notes", async (req, res) =>{
    const newNote = new Note(req.body);
    await newNote.save();
    res.json(newNote);
});
//delete note
app.delete("/notes/:id", async(req, res) => {
    await 
Note.findByIdAndDelete(req.params.id);
   res.json({message: "Note deleted"});
});
// server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});