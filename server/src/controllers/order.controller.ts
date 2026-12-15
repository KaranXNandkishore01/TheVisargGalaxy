import { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/database.js';
import { ProjectOrder } from '../models/ProjectOrder.js';
import {
  buildBaseOrderId,
  createOrderSchema,
  updateProjectOrderStatusSchema,
} from '../schemas/order.schema.js';
import { ApiError } from '../utils/ApiError.js';

function assertDb(): void {
  if (!isDatabaseConnected()) {
    throw new ApiError(
      503,
      'Our order database is temporarily unavailable. Please verify MongoDB configuration.'
    );
  }
}

export async function createProjectOrderHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        'Please review the highlighted fields and try again.',
        parsed.error.flatten().fieldErrors
      );
    }

    const data = parsed.data;
    const baseOrderId = buildBaseOrderId(data.clientName, data.phone);

    let candidate = baseOrderId;
    let suffix = 2;
    while (await ProjectOrder.exists({ orderIdLower: candidate.toLowerCase() })) {
      candidate = `${baseOrderId}-${suffix}`;
      suffix += 1;
    }

    const created = await ProjectOrder.create({
      orderId: candidate,
      orderIdLower: candidate.toLowerCase(),
      clientName: data.clientName,
      phone: data.phone,
      email: data.email,
      projectName: data.projectName,
      serviceRequired: data.serviceRequired,
      paymentOption: data.paymentOption,
      budget: data.budget,
      timeline: data.timeline,
      projectDescription: data.projectDescription,
    });

    res.status(201).json({
      success: true,
      message: 'Project order placed successfully.',
      data: {
        orderId: created.orderId,
        projectName: created.projectName,
        status: created.status,
        statusNote: created.statusNote,
        createdAt: created.createdAt.toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjectOrderStatusHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const rawId = decodeURIComponent(req.params.orderId || '').trim().toLowerCase();
    if (!rawId) {
      throw new ApiError(400, 'Please enter a valid Project / Order ID.');
    }

    const order = await ProjectOrder.findOne({ orderIdLower: rawId }).lean();
    if (!order) {
      throw new ApiError(404, 'No project found with that Order ID.');
    }

    res.status(200).json({
      success: true,
      data: {
        orderId: order.orderId,
        projectName: order.projectName,
        clientName: order.clientName,
        serviceRequired: order.serviceRequired,
        paymentOption: order.paymentOption,
        budget: order.budget,
        timeline: order.timeline,
        status: order.status,
        statusNote: order.statusNote,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

/* -------------------- ADMIN PROJECT ORDER MANAGEMENT -------------------- */

export async function listProjectOrdersAdminHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const orders = await ProjectOrder.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
}

export async function updateProjectOrderAdminHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const parsed = updateProjectOrderStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Invalid status update.', parsed.error.flatten().fieldErrors);
    }

    const updated = await ProjectOrder.findByIdAndUpdate(
      req.params.id,
      {
        status: parsed.data.status,
        statusNote: parsed.data.statusNote,
      },
      { new: true }
    ).lean();

    if (!updated) throw new ApiError(404, 'Project order not found.');
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteProjectOrderAdminHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    assertDb();
    const deleted = await ProjectOrder.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new ApiError(404, 'Project order not found.');
    res.status(200).json({ success: true, message: 'Project order deleted.' });
  } catch (error) {
    next(error);
  }
}
