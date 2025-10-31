import CV from "../models/cvModel.js";

export const getAllCVs = async (req, res) => {
  const { page = 1, limit = 10, sortBy = "updatedAt", order = "desc" } = req.query;
  const cvs = await CV.find({ user: req.user._id })
    .sort({ [sortBy]: order === "desc" ? -1 : 1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await CV.countDocuments({ user: req.user._id });

  res.json({
    success: true,
    data: { cvs, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } }
  });
};

export const createCV = async (req, res) => {
  const cv = await CV.create({ user: req.user._id, title: req.body.title });
  res.status(201).json({ success: true, data: cv });
};

export const updateCV = async (req, res) => {
  const cv = await CV.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
  res.json({ success: true, data: cv });
};

export const deleteCV = async (req, res) => {
  await CV.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ success: true, message: "CV deleted successfully" });
};
