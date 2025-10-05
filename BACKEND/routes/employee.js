const router = require("express").Router();
const Employee = require("../models/Employee");

// GET all employee
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    console.error("Fetch employees failed:", err);
    res.status(500).json({ message: "Server error fetching employees" });
  }
});

// fetch employee
router.post("/", async (req, res) => {
  const { name, role, contact, baseSalary } = req.body;
  const newEmp = new Employee({ name, role, contact, baseSalary });
  try {
    const savedEmp = await newEmp.save();
    res.json(savedEmp);
  } catch (err) {
    console.error("Save employee failed:", err);
    res.status(400).json({ message: "Failed to save employee" });
  }
});


//update employee
router.put("/:id", async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Failed to update employee" });
  }
});


//delete employee
router.delete("/:id", async(req, res)=>{

    try{
        await Employee.findByIdAndDelete(req.params.id);
        res.json({message: "Employee deleted!"});

    }catch(err){
        console.error(err);
        res.status(500).json({message: "Error deleting employee"});
    }
});

router.put("/details/:id", async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      { $set: { details: req.body.details } },
      { new: true } // ✅ This should be inside the 3rd argument, not another object
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update employee details" });
  }
});


module.exports = router;

