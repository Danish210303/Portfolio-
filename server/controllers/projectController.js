import Project from "../models/Project.js";

// GET /api/projects
export async function getProjects(req, res, next) {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const projects = await Project.find(query).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
}

// GET /api/projects/:id  (id or slug)
export async function getProject(req, res, next) {
  try {
    const { id } = req.params;
    const isObjectId = /^[a-f\d]{24}$/i.test(id);
    const project = isObjectId
      ? await Project.findById(id)
      : await Project.findOne({ slug: id });

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}
