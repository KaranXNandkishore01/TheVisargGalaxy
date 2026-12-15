import { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/database.js';
import { BlogPost } from '../models/BlogPost.js';
import { Inquiry } from '../models/Inquiry.js';
import { Project } from '../models/Project.js';
import { ServiceOffer } from '../models/ServiceOffer.js';
import { TeamMember } from '../models/TeamMember.js';
import {
  blogPostSchema,
  projectSchema,
  serviceOfferSchema,
  teamMemberSchema,
  updateOrderSchema,
} from '../schemas/management.schema.js';
import { ApiError } from '../utils/ApiError.js';

function assertDb(): void {
  if (!isDatabaseConnected()) {
    throw new ApiError(
      503,
      'MongoDB is currently disconnected. Please start MongoDB or verify MONGODB_URI.'
    );
  }
}

/* -------------------- ORDERS / INQUIRIES -------------------- */

export async function listOrdersHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const orders = await Inquiry.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
}

export async function updateOrderHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = updateOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid order update payload.', parsed.error.flatten().fieldErrors);
    }

    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: parsed.data.status, adminNotes: parsed.data.adminNotes },
      { new: true }
    ).lean();

    if (!updated) throw new ApiError(404, 'Order / inquiry not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteOrderHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await Inquiry.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Order / inquiry not found.');
    res.status(200).json({ success: true, message: 'Order deleted.' });
  } catch (error) {
    next(error);
  }
}

/* -------------------- SERVICES & OFFERS -------------------- */

export async function listServicesAdminHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const services = await ServiceOffer.find().sort({ number: 1, createdAt: 1 }).lean();
    res.status(200).json({ success: true, data: services });
  } catch (error) {
    next(error);
  }
}

export async function createServiceHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = serviceOfferSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid service/offer data.', parsed.error.flatten().fieldErrors);
    }
    const created = await ServiceOffer.create(parsed.data);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateServiceHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = serviceOfferSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid service/offer data.', parsed.error.flatten().fieldErrors);
    }
    const updated = await ServiceOffer.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) throw new ApiError(404, 'Service not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteServiceHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await ServiceOffer.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Service not found.');
    res.status(200).json({ success: true, message: 'Service deleted.' });
  } catch (error) {
    next(error);
  }
}

/* -------------------- PROJECTS & IMAGES -------------------- */

export async function listProjectsAdminHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
}

export async function createProjectHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = projectSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid project data.', parsed.error.flatten().fieldErrors);
    }
    const created = await Project.create(parsed.data);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateProjectHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = projectSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid project data.', parsed.error.flatten().fieldErrors);
    }
    const updated = await Project.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) throw new ApiError(404, 'Project not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteProjectHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await Project.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Project not found.');
    res.status(200).json({ success: true, message: 'Project deleted.' });
  } catch (error) {
    next(error);
  }
}

/* -------------------- BLOGS & INSIGHTS -------------------- */

export async function listBlogsAdminHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const blogs = await BlogPost.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: blogs });
  } catch (error) {
    next(error);
  }
}

export async function createBlogHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid blog post data.', parsed.error.flatten().fieldErrors);
    }
    const created = await BlogPost.create(parsed.data);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateBlogHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid blog post data.', parsed.error.flatten().fieldErrors);
    }
    const updated = await BlogPost.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) throw new ApiError(404, 'Blog post not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteBlogHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await BlogPost.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Blog post not found.');
    res.status(200).json({ success: true, message: 'Blog post deleted.' });
  } catch (error) {
    next(error);
  }
}

/* -------------------- TEAM MEMBERS -------------------- */

export async function listTeamAdminHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const members = await TeamMember.find().sort({ order: 1, createdAt: 1 }).lean();
    res.status(200).json({ success: true, data: members });
  } catch (error) {
    next(error);
  }
}

export async function createTeamMemberHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = teamMemberSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid team member data.', parsed.error.flatten().fieldErrors);
    }
    const created = await TeamMember.create(parsed.data);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateTeamMemberHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = teamMemberSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid team member data.', parsed.error.flatten().fieldErrors);
    }
    const updated = await TeamMember.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) throw new ApiError(404, 'Team member not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteTeamMemberHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await TeamMember.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Team member not found.');
    res.status(200).json({ success: true, message: 'Team member removed.' });
  } catch (error) {
    next(error);
  }
}
