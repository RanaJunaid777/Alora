"use client"

import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  Package,
  PlusCircle,
  Trash2,
  Upload,
  ExternalLink,
  LogOut,
  Tag,
  Layers,
  CheckCircle,
  AlertCircle,
  Loader2,
  ShoppingBag,
  Clock,
  Phone,
  MapPin,
} from "lucide-react"

interface Product {
  id: string
  name: string
  price: string
  description: string
  image: string
  badge?: string
  materials: string[]
  dimensions?: string
  category?: string
  createdAt?: string
}

interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  address: string
  city: string
  notes?: string
  paymentMethod: string
  items: { id: string; name: string; price: string; quantity: number; image: string }[]
  totalAmount: string
  status: string
  createdAt: string
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [activeTab, setActiveTab] = useState<"products" | "orders">("products")
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Form states
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Birthday")
  const [badge, setBadge] = useState("New")
  const [materials, setMaterials] = useState("Chocolates, Velvet Box, Custom Card")
  const [dimensions, setDimensions] = useState("10x10x4 inches")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login")
    } else if (status === "authenticated" && (session?.user as any)?.role !== "admin") {
      router.push("/admin/login?error=AccessDenied")
    }
  }, [status, session, router])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/products")
      const data = await res.json()
      if (data.success) {
        setProducts(data.products)
      }
    } catch (err) {
      console.error("Error loading products", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders")
      const data = await res.json()
      if (data.success) {
        setOrders(data.orders)
      }
    } catch (err) {
      console.error("Error loading orders", err)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchOrders()
  }, [])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !price) {
      setMessage({ type: "error", text: "Please enter product name and price" })
      return
    }

    setSubmitting(true)
    setMessage(null)

    try {
      let uploadedImageUrl = imagePreview || "/placeholder.svg"

      // Upload image if file selected
      if (imageFile) {
        const formData = new FormData()
        formData.append("file", imageFile)

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })
        const uploadData = await uploadRes.json()

        if (!uploadData.success) {
          throw new Error(uploadData.error || "Failed to upload image")
        }
        uploadedImageUrl = uploadData.url
      }

      // Save product to database
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: price.startsWith("Rs.") ? price : `Rs. ${price}`,
          description,
          category,
          badge,
          materials: materials.split(",").map((m) => m.trim()),
          dimensions,
          image: uploadedImageUrl,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setMessage({ type: "success", text: "Gift Box added successfully!" })
        // Reset form
        setName("")
        setPrice("")
        setDescription("")
        setImageFile(null)
        setImagePreview("")
        fetchProducts()
      } else {
        throw new Error(data.error || "Failed to save product")
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "An error occurred" })
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteProduct = async (id: string, productName: string) => {
    if (!confirm(`Are you sure you want to delete "${productName}"?`)) return

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" })
      const data = await res.json()
      if (data.success) {
        setProducts(products.filter((p) => p.id !== id))
        setMessage({ type: "success", text: "Product deleted." })
      }
    } catch (err) {
      alert("Failed to delete product")
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#F7F4EF] flex items-center justify-center">
        <Loader2 className="animate-spin text-amber-800" size={32} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-neutral-900">
      {/* Top Navbar */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black uppercase tracking-wider text-neutral-900">
              ALORA<span className="text-amber-700">.PK</span>
            </span>
            <span className="bg-amber-100 text-amber-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-3">
            {session?.user?.email && (
              <span className="text-xs text-neutral-600 bg-neutral-100 border border-neutral-200 px-3 py-1.5 rounded-lg hidden sm:inline-block font-medium">
                {session.user.email}
              </span>
            )}
            <a
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 px-3.5 py-2 rounded-lg transition"
            >
              <ExternalLink size={15} /> View Store
            </a>

            <button
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg transition cursor-pointer"
            >
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
              message.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              activeTab === "products"
                ? "bg-neutral-900 text-white shadow-sm"
                : "bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200"
            }`}
          >
            <Package size={16} /> Gift Boxes ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              activeTab === "orders"
                ? "bg-neutral-900 text-white shadow-sm"
                : "bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200"
            }`}
          >
            <ShoppingBag size={16} /> Customer Orders ({orders.length})
          </button>
        </div>

        {activeTab === "orders" ? (
          /* Orders Tab */
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-100">
              <h2 className="text-lg font-bold text-neutral-900">Customer Orders</h2>
              <span className="text-xs text-neutral-500">{orders.length} total orders</span>
            </div>

            {orders.length === 0 ? (
              <div className="py-16 text-center text-neutral-400">
                <ShoppingBag className="mx-auto mb-2 opacity-50 text-amber-800" size={36} />
                <p className="text-sm font-medium text-neutral-700">No orders placed yet.</p>
                <p className="text-xs text-neutral-400">Customer orders will appear here automatically.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50/60 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sm text-neutral-900">
                            {order.id}
                          </span>
                          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black text-[#855C08]">
                          {order.totalAmount}
                        </span>
                        <p className="text-xs text-neutral-500">{order.paymentMethod}</p>
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="font-bold text-neutral-800">{order.customerName}</p>
                        <p className="text-neutral-500">{order.customerEmail}</p>
                        <p className="text-neutral-700 flex items-center gap-1 mt-1 font-semibold">
                          <Phone size={12} className="text-amber-700" /> {order.customerPhone}
                        </p>
                      </div>
                      <div>
                        <p className="text-neutral-700 flex items-start gap-1">
                          <MapPin size={12} className="text-amber-700 flex-shrink-0 mt-0.5" />
                          <span>
                            {order.address}, <strong>{order.city}</strong>
                          </span>
                        </p>
                        {order.notes && (
                          <p className="text-neutral-500 italic mt-1 bg-white p-2 rounded-lg border border-neutral-200">
                            "{order.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Items */}
                    <div className="pt-2 border-t border-neutral-200/80">
                      <p className="text-[11px] font-bold uppercase text-neutral-500 mb-2">
                        Items ({order.items.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-neutral-200 text-xs"
                          >
                            <span className="font-bold text-neutral-800">{item.name}</span>
                            <span className="text-neutral-400">x{item.quantity}</span>
                            <span className="text-[#855C08] font-semibold">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Products Tab */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Add Product Form */}
            <div className="lg:col-span-5">
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm sticky top-24">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-neutral-100">
                  <PlusCircle className="text-amber-800" size={20} />
                  <h2 className="text-lg font-bold text-neutral-900">Add New Gift Box</h2>
                </div>

                <form onSubmit={handleCreateProduct} className="space-y-4">
                  {/* Product Name */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Box Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Pink Memories Chocolate Box"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                      required
                    />
                  </div>

                  {/* Price & Category */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                        Price (Rs.) *
                      </label>
                      <input
                        type="text"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="e.g. 4,500"
                        className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                        Badge
                      </label>
                      <select
                        value={badge}
                        onChange={(e) => setBadge(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                      >
                        <option value="New">New</option>
                        <option value="Best Seller">Best Seller</option>
                        <option value="Limited">Limited</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={2}
                      placeholder="Includes customized polaroids, chocolates, and velvet ribbon..."
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                    />
                  </div>

                  {/* Materials / What's Inside */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      What's Inside (comma separated)
                    </label>
                    <input
                      type="text"
                      value={materials}
                      onChange={(e) => setMaterials(e.target.value)}
                      placeholder="Chocolates, Teddy, Custom Photos"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Upload Photo *
                    </label>
                    <div className="border-2 border-dashed border-neutral-300 hover:border-amber-700 rounded-xl p-4 text-center cursor-pointer transition bg-neutral-50 relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      {imagePreview ? (
                        <div className="relative h-36 w-full rounded-lg overflow-hidden">
                          <Image
                            src={imagePreview}
                            alt="Upload preview"
                            fill
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <div className="py-4 flex flex-col items-center justify-center text-neutral-500">
                          <Upload size={28} className="mb-2 text-amber-700" />
                          <p className="text-xs font-medium">Click to upload product photo</p>
                          <p className="text-[10px] text-neutral-400 mt-1">PNG, JPG, or WEBP</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold py-3.5 rounded-xl shadow transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} /> Adding Product...
                      </>
                    ) : (
                      <>
                        <PlusCircle size={18} /> Publish Gift Box
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: Existing Products List */}
            <div className="lg:col-span-7">
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-100">
                  <h2 className="text-lg font-bold text-neutral-900">Current Gift Boxes</h2>
                  <span className="text-xs text-neutral-500">{products.length} products published</span>
                </div>

                {loading ? (
                  <div className="py-16 text-center text-neutral-400">
                    <Loader2 className="animate-spin mx-auto mb-2 text-amber-800" size={24} />
                    <p className="text-sm">Loading products...</p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="py-16 text-center text-neutral-400">
                    <Package className="mx-auto mb-2 opacity-50" size={36} />
                    <p className="text-sm font-medium">No gift boxes yet.</p>
                    <p className="text-xs">Add your first product using the form on the left!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-4 rounded-xl border border-neutral-100 hover:border-neutral-200 bg-neutral-50/50 transition group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-200 flex-shrink-0">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-neutral-900 text-sm">{product.name}</h3>
                              {product.badge && (
                                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                  {product.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-bold text-[#855C08] mt-0.5">{product.price}</p>
                            <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                              {product.materials?.join(", ") || product.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteProduct(product.id, product.name)}
                            className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Delete Box"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
