import { NextResponse } from 'next/server';
import getPrisma from '../../../../lib/prisma';
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const user = await getPrisma().user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  return NextResponse.json({ access_token: token });
}
