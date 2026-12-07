import { prisma } from "../lib/prisma.js";

export const createTask = async (req, res) => {
  try {
    let { title, task, status } = req.body;
    let userid = req.userId;

    if (!userid) {
      return res.status(401).json({
        success: false,
        message: "User is not authenticated! Please Login",
      });
    }

    if (!title?.trim() || !task?.trim()) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    let newTask = await prisma.todo.create({
      data: {
        task: task.trim(),
        title: title.trim(),
        status: status,
        user: {
          connect: {
            id: userid,
          },
        },
      },
    });

    return res.status(201).json({
      success: true,
      task: newTask,
      message: "Task created successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};

export const getTask = async (req, res) => {
  try {
    let taskid = req.params.id;
    let userid = req.userId;

    if (!userid) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! Please login first.",
      });
    }

    let task = await prisma.todo.findFirst({
      where: {
        id: taskid,
        userId: userid,
      },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found!",
      });
    }

    return res.status(200).json({
      success: true,
      task,
      message: "Task fetched successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    let taskid = req.params.id;
    let userid = req.userId;
    let { title, task, status } = req.body;

    if (!userid) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! Please login first.",
      });
    }

    if (!title && !task && !status) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update!",
      });
    }

    let updatedTask = await prisma.todo.updateMany({
      where: {
        id: taskid,
        userId: userid,
      },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(task !== undefined && { task: task.trim() }),
        ...(status !== undefined && { status }),
      },
    });

    if (updatedTask.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found!",
      });
    }

    let taskData = await prisma.todo.findUnique({
      where: { id: taskid },
    });

    return res.status(200).json({
      success: true,
      task: taskData,
      message: "Task updated successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    let taskid = req.params.id;
    let userid = req.userId;

    if (!userid) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! Please login first.",
      });
    }

    let deletedTask = await prisma.todo.deleteMany({
      where: {
        id: taskid,
        userId: userid,
      },
    });

    if (deletedTask.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found!",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    let userid = req.userId;
    if (!userid) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! Please login first.",
      });
    }
    
    let allTask = await prisma.todo.findMany({
      where: {
        userId: userid,
      },
    });

    return res.status(200).json({
      success: true,
      message: "All Task Fetched !",
      tasks: allTask,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
