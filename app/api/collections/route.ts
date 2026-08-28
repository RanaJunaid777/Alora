import { NextResponse } from "next/server"
import { getCollections, createCollection } from "@/lib/db"

export async function GET() {
  try {
    const collections = await getCollections()
    return NextResponse.json({ success: true, collections })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, image, count, link } = body

    if (!name || !image) {
      return NextResponse.json(
        { success: false, error: "Please provide collection name and image" },
        { status: 400 }
      )
    }

    const newCollection = await createCollection({
      name: name.toUpperCase(),
      image,
      count: count || "Special Edition",
      link: link || "/shop",
    })

    return NextResponse.json({ success: true, collection: newCollection }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
