import { NextResponse } from 'next/server';
import getPrisma from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
  const token = req.headers.get('Authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;
  const accounts = await getPrisma().account.findMany({ where: { userId: decoded.sub } });
  return NextResponse.json(accounts);
}
