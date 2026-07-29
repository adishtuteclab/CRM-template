import { z } from 'zod'

export const customerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().min(2, 'Company is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z
    .string()
    .min(10, 'Phone must be at least 10 characters')
    .regex(/^[+\d\s()-]+$/, 'Invalid phone format'),
  address: z.string().min(5, 'Address is required'),
  status: z.enum(['active', 'inactive', 'lead', 'prospect']),
  tags: z
    .array(z.enum(['VIP', 'Lead', 'Customer', 'Prospect', 'Inactive']))
    .min(1, 'Select at least one tag'),
  notes: z.string().max(500, 'Notes must be under 500 characters').optional(),
})

export type CustomerFormValues = z.infer<typeof customerSchema>

export const activitySchema = z.object({
  type: z.enum(['call', 'meeting', 'email', 'note', 'task']),
  title: z.string().min(2, 'Title is required'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  user: z.string().min(2, 'User name is required'),
})

export type ActivityFormValues = z.infer<typeof activitySchema>
