const taskRepo = require("../repository/task-repo");


const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ success: false, message: "Title and description are required" });
    }

    const task = await taskRepo.createTask(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAllTasks = async (req, res) => {
  try {
    const tasks = await taskRepo.getAll();
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await taskRepo.getById(req.params.id);
    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const updatedTask = await taskRepo.updateById(req.params.id, req.body);
    if (!updatedTask)
      return res.status(404).json({ success: false, message: "Task not found" });

    res.status(200).json({ success: true, data: updatedTask });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const deletedTask = await taskRepo.deleteById(req.params.id);
    if (!deletedTask)
      return res.status(404).json({ success: false, message: "Task not found" });

    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully", data: deletedTask });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
