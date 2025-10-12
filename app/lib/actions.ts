'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// ✅ Define your validation schema
const FormSchema = z.object({
  id: z.string().optional(), // optional if auto-generated
  customerId: z.string(),
  amount: z.coerce.number(), // converts string to number
  status: z.enum(['pending', 'paid']),
  date: z.string().optional(), // optional if auto-generated
});

export async function createInvoice(formData: FormData) {
  const rawFormData = {
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  };

  const { customerId, amount, status } = FormSchema.parse(rawFormData);
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');


  console.log({ customerId, amountInCents, status });

  return { success: true };
}
