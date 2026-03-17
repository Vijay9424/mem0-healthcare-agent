// app/api/conversations/[id]/route.ts
import { loadChat, deleteChat } from "@/lib/chat-storage";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const messages = await loadChat(id);
  return Response.json(messages);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  await deleteChat(id);
  return new Response(null, { status: 204 });
}

