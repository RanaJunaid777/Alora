import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true })
    }

    const ext = path.extname(file.name) || ".jpg"
    const safeName = `gift-${Date.now()}-${Math.random().toString(36).substring(2, 7)}${ext}`
    const filePath = path.join(uploadsDir, safeName)

    fs.writeFileSync(filePath, buffer)

    const fileUrl = `/uploads/${safeName}`
    return NextResponse.json({ success: true, url: fileUrl })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
