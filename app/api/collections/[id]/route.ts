import { NextResponse } from "next/server"
import { updateCollection, deleteCollection } from "@/lib/db"

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const updated = await updateCollection(id, body)

    if (!updated) {
      return NextResponse.json({ success: false, error: "Collection not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, collection: updated })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const success = await deleteCollection(id)

    if (!success) {
      return NextResponse.json({ success: false, error: "Collection not found or could not be deleted" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
