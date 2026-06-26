import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const todos = await prisma.todo.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(todos);
}

export async function POST(req) {
  const body = await req.json();

  const todo = await prisma.todo.create({
    data: {
      title: body.title,
      desc: body.desc,
      dueDate: new Date(body.dueDate),
      priority: body.priority,
    },
  });

  return NextResponse.json(todo);
}