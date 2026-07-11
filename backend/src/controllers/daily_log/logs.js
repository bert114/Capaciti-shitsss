import catchAsync from "../../utils/asyncFunction.js"; // Adjust path to your utils
import {
  createLogService,
  getAllLogsService,
  getLogByIdService,
  updateLogService,
  deleteLogService,
} from "../../services/log.services.js";

// @desc    Create a new log entry
// @route   POST /api/logs
export const createLog = catchAsync(async (req, res, next) => {
  const { clerkId } = req.user;
  const newLog = await createLogService(clerkId, req.body);

  return res.status(201).json({
    success: true,
    data: newLog,
  });
});

// @desc    Get all logs
// @route   GET /api/logs
export const getAllLogs = catchAsync(async (req, res, next) => {
  const { rows, count } = await getAllLogsService();

  return res.status(200).json({
    success: true,
    count,
    logs: rows,
  });
});

// @desc    Get a log by ID
// @route   GET /api/logs/:id
export const getLogById = catchAsync(async (req, res, next) => {
  const log = await getLogByIdService(req.params.id);

  if (!log) {
    return res
      .status(404)
      .json({ success: false, message: "Log entry not found" });
  }

  return res.status(200).json({
    success: true,
    data: log,
  });
});

// @desc    Update a log entry
// @route   PUT /api/logs/:id
export const updateLog = catchAsync(async (req, res, next) => {
  const updatedLog = await updateLogService(req.params.id, req.body);

  console.log("updated log", updateLog);

  if (!updatedLog) {
    return res
      .status(404)
      .json({ success: false, message: "Log entry not found" });
  }

  return res.status(200).json({
    success: true,
    data: updatedLog,
  });
});

// @desc    Delete a log entry
// @route   DELETE /api/logs/:id
export const deleteLog = catchAsync(async (req, res, next) => {
  console.log("deleting......");

  const isDeleted = await deleteLogService(req.params.id);

  if (!isDeleted) {
    return res
      .status(404)
      .json({ success: false, message: "Log entry not found" });
  }

  return res.status(200).json({
    success: true,
    message: "Log entry deleted successfully",
  });
});
