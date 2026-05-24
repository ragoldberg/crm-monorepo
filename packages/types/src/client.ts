import { z } from 'zod';

export const clientStageSchema = z.enum(['PROSPECT', 'CONTACTED', 'NEGOTIATION', 'CONCLUDED', 'LOST']);

export const createClientSchema = z.object({
  name: z.string().min(2, { message: "O nome do cliente necessita conter ao menos 2 caracteres." }),
  email: z.string().email({ message: "E-mail inválido." }),
  phone: z.string().min(10, { message: "O telefone deve conter DDD e número válidos." }),
  stage: clientStageSchema.default('PROSPECT'),
  companyName: z.string().optional()
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type ClientStage = z.infer<typeof clientStageSchema>;

export interface Client {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  phone: string;
  stage: ClientStage;
  companyName?: string | null;
  createdAt: Date;
  updatedAt: Date;
}