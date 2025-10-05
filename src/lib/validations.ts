import { z } from "zod";
import { UserRole, JobType, WorkType, ApplicationStatus } from "@prisma/client";

// User schemas
export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.nativeEnum(UserRole),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const profileUpdateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
  location: z
    .string()
    .max(100, "Location must be less than 100 characters")
    .optional(),
  website: z.string().url("Invalid website URL").optional().or(z.literal("")),
  phone: z.string().max(20, "Phone must be less than 20 characters").optional(),
});

// Job schemas
export const jobCreateSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  location: z.string().min(2, "Location must be at least 2 characters"),
  salary: z.string().optional(),
  jobType: z.nativeEnum(JobType),
  workType: z.nativeEnum(WorkType),
  description: z.string().min(50, "Description must be at least 50 characters"),
  requirements: z.string().optional(),
  benefits: z.string().optional(),
});

export const jobUpdateSchema = jobCreateSchema.partial();

export const jobSearchSchema = z.object({
  query: z.string().optional(),
  location: z.string().optional(),
  jobType: z.nativeEnum(JobType).optional(),
  workType: z.nativeEnum(WorkType).optional(),
  company: z.string().optional(),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(50).default(10),
});

// Application schemas
export const applicationCreateSchema = z.object({
  jobId: z.string().cuid(),
  coverLetter: z
    .string()
    .max(1000, "Cover letter must be less than 1000 characters")
    .optional(),
  resumeUrl: z.string().url("Invalid resume URL").optional(),
});

export const applicationUpdateSchema = z.object({
  status: z.nativeEnum(ApplicationStatus),
});

// Type exports
export type SignUpData = z.infer<typeof signUpSchema>;
export type SignInData = z.infer<typeof signInSchema>;
export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;
export type JobCreateData = z.infer<typeof jobCreateSchema>;
export type JobUpdateData = z.infer<typeof jobUpdateSchema>;
export type JobSearchData = z.infer<typeof jobSearchSchema>;
export type ApplicationCreateData = z.infer<typeof applicationCreateSchema>;
export type ApplicationUpdateData = z.infer<typeof applicationUpdateSchema>;
