
import * as z from "zod";
import { CANDIDATE_STATUSES } from "@/types/candidateStatus";

export const candidateSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional().or(z.literal("")),
  mobile: z.string().optional().or(z.literal("")),
  location: z.string().optional().or(z.literal("")),
  current_job_title: z.string().optional().or(z.literal("")),
  current_employer: z.string().optional().or(z.literal("")),
  experience_years: z.coerce.number().min(0).optional().or(z.literal(0)),
  expected_salary: z.coerce.number().min(0).optional().or(z.literal(0)),
  current_salary: z.coerce.number().min(0).optional().or(z.literal(0)),
  highest_qualification: z.string().optional().or(z.literal("")),
  specialization: z.string().optional().or(z.literal("")),
  linkedin_profile: z.string().optional().or(z.literal("")),
  status: z.enum(CANDIDATE_STATUSES).default('new'),
  source: z.string().optional().or(z.literal("")),
  additional_info: z.string().optional().or(z.literal("")),
});

export type CandidateFormData = z.infer<typeof candidateSchema>;
