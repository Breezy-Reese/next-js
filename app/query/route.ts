import postgres from 'postgres';
import { NextResponse } from 'next/server';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

 async function listInvoices() {
 	const data = await sql<{ amount: number; name: string }[]>`
     SELECT invoices.amount, customers.name
    FROM invoices
     JOIN customers ON invoices.customer_id = customers.id
     WHERE invoices.amount = 666;
   `;

	return data;
}

export async function GET() {
  const data = await listInvoices();
  return NextResponse.json(data);
}



