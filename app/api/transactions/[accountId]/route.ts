import { NextResponse } from 'next/server';
import getPrisma from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

export async function GET(req: Request, { params }: { params: Promise<{ accountId: string }> }) {
  const { accountId } = await params;
  const token = req.headers.get('Authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;
  const transactions = await getPrisma().transaction.findMany({ 
    where: { 
      accountId: accountId,
      account: {
        userId: decoded.sub
      }
    } 
  });
  return NextResponse.json(transactions);
}
