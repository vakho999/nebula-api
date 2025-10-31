import mongoose from "mongoose";

const cvSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  template: { type: String, default: "europass" },
  colorTheme: { type: String, default: "blue" },
  fontFamily: { type: String, default: "sans" },
  data: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("CV", cvSchema);
