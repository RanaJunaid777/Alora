import { NextResponse } from "next/server"
import { getOrders, createOrder } from "@/lib/db"

export async function GET() {
  try {
    const orders = await getOrders()
    return NextResponse.json({ success: true, orders })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      customerName,
      customerEmail,
      customerPhone,
      address,
      city,
      notes,
      paymentMethod,
      items,
      totalAmount,
    } = body

    if (!customerName || !customerPhone || !address || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Please provide all required delivery details" },
        { status: 400 }
      )
    }

    const newOrder = await createOrder({
      customerName,
      customerEmail: customerEmail || "guest@alora.pk",
      customerPhone,
      address,
      city: city || "Karachi",
      notes,
      paymentMethod: paymentMethod || "Bank Transfer",
      items,
      totalAmount,
    })

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
