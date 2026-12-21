const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://127.0.0.1:27017/studentDB";

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Define Student Schema and Model before routes
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Student name is required"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Student age is required"],
    min: [1, "Age must be a positive number"],
  },
  course: {
    type: String,
    required: [true, "Course name is required"],
    trim: true,
  },
  branch: {
    type: String,
    required: [true, "Academic branch is required"],
    trim: true,
  },
});

const Student = mongoose.model("Student", studentSchema, "students");

// 1. CREATE - Add a new student record
app.post("/students", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const savedStudent = await newStudent.save();
    return res.status(201).json(savedStudent);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        error: "Invalid student data",
        details: error.message,
      });
    }
    return res.status(500).json({
      error: "Failed to create student record",
      details: error.message,
    });
  }
});

// 2. READ - Retrieve all student records
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({
      error: "Failed to fetch student records",
      details: error.message,
    });
  }
});

// 3. UPDATE - Update a student record by MongoDB ID
app.put("/students/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid MongoDB student ID format" });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: "Student record not found" });
    }

    return res.status(200).json(updatedStudent);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        error: "Invalid update data",
        details: error.message,
      });
    }
    return res.status(500).json({
      error: "Failed to update student record",
      details: error.message,
    });
  }
});

// 4. DELETE - Delete a student record by MongoDB ID
app.delete("/students/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid MongoDB student ID format" });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ error: "Student record not found" });
    }

    return res.status(200).json({
      message: "Student deleted successfully",
      deletedStudent,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to delete student record",
      details: error.message,
    });
  }
});

// Connect to MongoDB first, then start the Express server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB: studentDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  });
