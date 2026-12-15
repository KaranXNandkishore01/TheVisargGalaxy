import { Router } from 'express';
import {
  createBlogHandler,
  createProjectHandler,
  createServiceHandler,
  deleteBlogHandler,
  deleteOrderHandler,
  deleteProjectHandler,
  deleteServiceHandler,
  listBlogsAdminHandler,
  listOrdersHandler,
  listProjectsAdminHandler,
  listServicesAdminHandler,
  updateBlogHandler,
  updateOrderHandler,
  updateProjectHandler,
  updateServiceHandler,
} from '../controllers/management.controller.js';
import { requireAdminAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.use(requireAdminAuth);

// Orders / Inquiries
router.get('/orders', listOrdersHandler);
router.patch('/orders/:id', updateOrderHandler);
router.delete('/orders/:id', deleteOrderHandler);

// Services & Offers
router.get('/services', listServicesAdminHandler);
router.post('/services', createServiceHandler);
router.put('/services/:id', updateServiceHandler);
router.delete('/services/:id', deleteServiceHandler);

// Projects & Images
router.get('/projects', listProjectsAdminHandler);
router.post('/projects', createProjectHandler);
router.put('/projects/:id', updateProjectHandler);
router.delete('/projects/:id', deleteProjectHandler);

// Blogs & Insights
router.get('/blogs', listBlogsAdminHandler);
router.post('/blogs', createBlogHandler);
router.put('/blogs/:id', updateBlogHandler);
router.delete('/blogs/:id', deleteBlogHandler);

export default router;
