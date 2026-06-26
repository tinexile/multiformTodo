import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// PUT /api/todos/:id
export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();

  const updatedTodo = await prisma.todo.update({
    where: {
      id,
    },
    data: {
      title: body.title,
      desc: body.desc,
      dueDate: new Date(body.dueDate),
      priority: body.priority,
    },
  });

  return NextResponse.json(updatedTodo);
}

// DELETE /api/todos/:id
export async function DELETE(req, { params }) {
  const { id } = await params;

  await prisma.todo.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    message: "Todo deleted successfully",
  });
}