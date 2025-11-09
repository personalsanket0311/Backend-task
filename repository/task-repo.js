const Task = require("../models/task-model");
const { v4: uuidv4 } = require("uuid");

let tasks = []; 

const createTask = async (data) => {
  const newTask = new Task(uuidv4(), data.title, data.description, data.completed);
  tasks.push(newTask);
  return newTask;
};


const getById = async (id) => {
  return tasks.find((task) => task.id === id);
};

const getAll = async () => {
  return tasks;
};

const updateById = async (id, data) => {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  tasks[index] = { ...tasks[index], ...data, updatedAt: new Date() };
  return tasks[index];
};

const deleteById = async (id) => {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  const deletedTask = tasks[index];
  tasks.splice(index, 1);
  return deletedTask;
};

module.exports = {
  createTask,
  getById,
  getAll,
  updateById,
  deleteById,
};
