import Todo from '../models/Todo.js';
import ErrorLog from '../models/ErrorLog.js';

// Get all todos
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, todos });
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 500,
      userId: req.user?._id
    });
    res.status(500).json({ error: error.message });
  }
};

// Create todo
export const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    const todo = await Todo.create({
      title,
      description,
      userId: req.user._id
    });

    res.status(201).json({ success: true, todo });
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 500,
      userId: req.user?._id
    });
    res.status(500).json({ error: error.message });
  }
};

// Update todo
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const todo = await Todo.findOne({ _id: id, userId: req.user._id });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    todo.title = title || todo.title;
    todo.description = description !== undefined ? description : todo.description;
    todo.completed = completed !== undefined ? completed : todo.completed;

    await todo.save();

    res.json({ success: true, todo });
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 500,
      userId: req.user?._id
    });
    res.status(500).json({ error: error.message });
  }
};

// Delete todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ success: true, message: 'Todo deleted' });
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 500,
      userId: req.user?._id
    });
    res.status(500).json({ error: error.message });
  }
};

// Toggle todo completion
export const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, userId: req.user._id });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({ success: true, todo });
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 500,
      userId: req.user?._id
    });
    res.status(500).json({ error: error.message });
  }
};