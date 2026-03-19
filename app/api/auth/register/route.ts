import { NextResponse } from 'next/server';
import getPrisma from '../../../../lib/prisma';
import * as bcrypt from 'bcrypt';

export async function POST(req: Request) {
  const { email, password, name } = await req.json();
  const hashedPassword = await bcrypt.hash(password, 10);
  
  const user = await getPrisma().user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });
  
  return NextResponse.json(user);
}
