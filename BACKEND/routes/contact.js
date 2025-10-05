import express from "express";
import Contact from "../models/Contact.js";


const router = express.Router();

//create new message
router.post("/", async(req, res)=>{

    try{
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json({message: "Contact message sent succesfully!"});
    }catch(err){
        res.status(500).json({message:"server error"});
    }
});

//get all contacts
router.get("/", async(req, res)=>{

    try{
        const contacts = await Contact.find().sort({createdAt: -1});
        res.json(contacts);
    }catch(err){
        res.status(500).json({message: "server error"});
    }
});

router.put("/:id/reply", async (req, res) => {
  try {
    const { reply } = req.body;
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      { $push: { replies: { text: reply, date: new Date() } } },
      { new: true }
    );
    res.json(updatedContact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add reply" });
  }
});

router.get("/by-email/:email", async (req, res) => {
  try {
    const contacts = await Contact.find({ email: req.params.email }).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;