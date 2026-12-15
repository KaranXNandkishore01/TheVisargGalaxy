import { Router } from 'express';
import {
  createBlogHandler,
  createProjectHandler,
  createServiceHandler,
  createTeamMemberHandler,
  deleteBlogHandler,
  deleteOrderHandler,
  deleteProjectHandler,
  deleteServiceHandler,
  deleteTeamMemberHandler,
  listBlogsAdminHandler,
  listOrdersHandler,
  listProjectsAdminHandler,
  listServicesAdminHandler,
  listTeamAdminHandler,
  updateBlogHandler,
  updateOrderHandler,
  updateProjectHandler,
  updateServiceHandler,
  updateTeamMemberHandler,
} from '../controllers/management.controller.js';
import {
  deleteProjectOrderAdminHandler,
  listProjectOrdersAdminHandler,
  updateProjectOrderAdminHandler,
} from '../controllers/order.controller.js';
import { requireAdminAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.use(requireAdminAuth);

// Project Orders
router.get('/project-orders', listProjectOrdersAdminHandler);
router.patch('/project-orders/:id', updateProjectOrderAdminHandler);
router.delete('/project-orders/:id', deleteProjectOrderAdminHandler);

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

// Team Members
router.get('/team', listTeamAdminHandler);
router.post('/team', createTeamMemberHandler);
router.put('/team/:id', updateTeamMemberHandler);
router.delete('/team/:id', deleteTeamMemberHandler);

export default router;
