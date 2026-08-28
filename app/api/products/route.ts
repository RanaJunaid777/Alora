import { NextResponse } from "next/server"
import { getProducts, createProduct } from "@/lib/db"

export async function GET() {
  try {
    const products = await getProducts()
    return NextResponse.json({ success: true, products })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, price, description, image, badge, materials, dimensions, category } = body

    if (!name || !price || !image) {
      return NextResponse.json(
        { success: false, error: "Name, price, and image are required" },
        { status: 400 }
      )
    }

    const newProduct = await createProduct({
      name,
      price,
      description: description || "Handcrafted with premium materials.",
      image,
      badge: badge || "New",
      materials: Array.isArray(materials) ? materials : materials ? [materials] : ["Premium Materials"],
      swatches: [{ name: "Standard", color: "#855C08" }],
      quickLookImages: [image],
      dimensions: dimensions || "Standard Gift Box",
      category: category || "All",
    })

    return NextResponse.json({ success: true, product: newProduct }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
