import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, trim: true, maxlength: 160 },
    description: { type: String, required: true },
    overview: { type: String, default: "" },
    problem: { type: String, default: "" },
    solution: { type: String, default: "" },
    architecture: { type: String, default: "" },
    keyFeatures: { type: [String], default: [] },
    contribution: { type: String, default: "" },
    technologies: { type: [String], default: [] },
    category: {
      type: String,
      enum: ["full-stack", "ai-ml", "automation"],
      default: "full-stack",
    },
    image: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    deployment: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
