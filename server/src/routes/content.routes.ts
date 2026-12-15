import { Router } from 'express';
import { isDatabaseConnected } from '../config/database.js';
import { BlogPost } from '../models/BlogPost.js';
import { Project } from '../models/Project.js';
import { ServiceOffer } from '../models/ServiceOffer.js';
import { TeamMember } from '../models/TeamMember.js';

const router = Router();

router.get('/services', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(200).json({ success: true, data: [] });
      return;
    }
    const items = await ServiceOffer.find({ isActive: true })
      .sort({ number: 1, createdAt: 1 })
      .lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

router.get('/projects', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(200).json({ success: true, data: [] });
      return;
    }
    const items = await Project.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

router.get('/projects/:slug', async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(404).json({ success: false, message: 'Project not found.' });
      return;
    }
    const item = await Project.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    }).lean();
    if (!item) {
      res.status(404).json({ success: false, message: 'Project not found.' });
      return;
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

router.get('/blogs', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(200).json({ success: true, data: [] });
      return;
    }
    const items = await BlogPost.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

router.get('/blogs/:slug', async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(404).json({ success: false, message: 'Article not found.' });
      return;
    }
    const item = await BlogPost.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    }).lean();
    if (!item) {
      res.status(404).json({ success: false, message: 'Article not found.' });
      return;
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

router.get('/team', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      res.status(200).json({ success: true, data: [] });
      return;
    }
    const items = await TeamMember.find({ isPublished: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

export default router;
