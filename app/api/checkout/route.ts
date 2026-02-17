import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { cart, total } = body;

  console.log("Order received:", cart, "Total:", total);

  // Here you would process payment and save order to DB

  return NextResponse.json({ message: "Order processed successfully!" });
}
