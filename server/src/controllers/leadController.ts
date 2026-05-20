import { Request, Response } from "express";
import Lead from "../models/Lead";
import { z } from "zod";
import mongoose from "mongoose";
import { Parser } from "json2csv";

const createLeadSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  status: z.enum(["new", "contacted", "qualified", "lost"]).optional(),
  source: z.enum(["website", "instagram", "referral"])
});

const updateLeadSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.email().optional(),
  status: z.enum(["new", "contacted", "qualified", "lost"]).optional(),
  source: z.enum(["website", "instagram", "referral"]).optional()
});

export const createLead = async (req: Request, res: Response) => {
  try {
    const validatedData = createLeadSchema.parse(req.body);

    const lead = await Lead.create({
      name: validatedData.name,
      email: validatedData.email.toLowerCase(),
      status: validatedData.status || "new",
      source: validatedData.source
    });

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead
    });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.issues
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getAllLeads = async (req: Request, res: Response) => {
  try {
    const { status, source, q, sort = "latest", page = "1" } = req.query;

    const filter: Record<string, unknown> = {};

    // Filter by status
    if (status) {
      filter.status = status;
    }

    // Filter by source
    if (source) {
      filter.source = source;
    }

    // Search by name or email
    if (q) {
      filter.$or = [
        { name: { $regex: q as string, $options: "i" } },
        { email: { $regex: q as string, $options: "i" } }
      ];
    }

    // Sort by latest or oldest
    const sortOption =
      sort === "oldest"
        ? ({ createdAt: 1 as const })
        : ({ createdAt: -1 as const });

    // Pagination
    const currentPage = Math.max(parseInt(page as string, 10) || 1, 1);
    const limit = 10;
    const skip = (currentPage - 1) * limit;

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limit),
      Lead.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      data: leads,
      meta: {
        page: currentPage,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getLeadById = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findById(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: lead
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const updateLead = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const validatedData = updateLeadSchema.parse(req.body);

    const lead = await Lead.findByIdAndUpdate(
      id,
      {
        ...validatedData,
        ...(validatedData.email && {
          email: validatedData.email.toLowerCase()
        })
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      data: lead
    });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.issues
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const deleteLead = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lead deleted successfully"
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getStatsSummary = async (
  _req: Request,
  res: Response
) => {
  try {
    const [totalLeads, newLeads, qualifiedLeads, contactedLeads] =
      await Promise.all([
        Lead.countDocuments(),
        Lead.countDocuments({ status: "new" }),
        Lead.countDocuments({ status: "qualified" }),
        Lead.countDocuments({ status: "contacted" }),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        totalLeads,
        newLeads,
        qualifiedLeads,
        contactedLeads,
      },
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const exportLeadsCsv = async (req: Request, res: Response) => {
  try {
    const { status, source, q, sort = "latest" } = req.query;

    const filter: Record<string, unknown> = {};

    if (status) {
      filter.status = status;
    }

    if (source) {
      filter.source = source;
    }

    if (q) {
      filter.$or = [
        { name: { $regex: q as string, $options: "i" } },
        { email: { $regex: q as string, $options: "i" } }
      ];
    }

    const sortOption =
      sort === "oldest"
        ? ({ createdAt: 1 as const })
        : ({ createdAt: -1 as const });

    const leads = await Lead.find(filter)
      .sort(sortOption)
      .lean();

    const fields = [
      "name",
      "email",
      "status",
      "source",
      "createdAt"
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(leads);

    res.header("Content-Type", "text/csv");
    res.attachment("leads.csv");

    return res.send(csv);
  } catch {
    return res.status(500).json({
      success: false,
      message: "Failed to export CSV"
    });
  }
};