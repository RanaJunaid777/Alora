import fs from "fs"
import path from "path"
import { getFirestore } from "./firebase-admin"

export interface Product {
  id: string
  name: string
  price: string
  description: string
  image: string
  badge?: "New" | "Back in stock" | "Limited" | "Best Seller" | "Custom"
  materials: string[]
  swatches: { name: string; color: string }[]
  quickLookImages: string[]
  dimensions: string
  category: string
  createdAt: string
}

export interface OrderItem {
  id: string
  name: string
  price: string
  quantity: number
  image: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  address: string
  city: string
  notes?: string
  paymentMethod: "Bank Transfer" | "JazzCash / EasyPaisa"
  items: OrderItem[]
  totalAmount: string
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered"
  createdAt: string
}

const dataDir = path.join(process.cwd(), "data")
const dataFilePath = path.join(dataDir, "products.json")
const ordersFilePath = path.join(dataDir, "orders.json")

const initialProducts: Product[] = [
  {
    id: "gb-1",
    name: "Green Teddy Surprise Box",
    price: "Rs. 3,500",
    description: "A deluxe hand-wrapped gift box with plush teddy bear, message in a bottle, and customized event items.",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop",
    badge: "Best Seller",
    materials: ["Premium Green Wrapping", "Plush Teddy", "Message Bottle"],
    swatches: [
      { name: "Green", color: "#355E3B" },
      { name: "Gold", color: "#FFD700" },
    ],
    quickLookImages: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=600&auto=format&fit=crop",
    ],
    dimensions: "Box Size: 10x10x4 inches",
    category: "Birthday",
    createdAt: new Date().toISOString(),
  },
  {
    id: "gb-2",
    name: "Pink Memories Chocolate Box",
    price: "Rs. 4,200",
    description: "Beautiful pink gift box featuring chocolates on sticks, customized personal photos, and elegant ribbon wrapping.",
    image: "https://images.unsplash.com/photo-1610260408226-5b62b70f0fa0?q=80&w=600&auto=format&fit=crop",
    badge: "New",
    materials: ["Custom Photos", "Assorted Chocolates", "Pink Presentation Box"],
    swatches: [
      { name: "Pink", color: "#FFC0CB" },
      { name: "Red", color: "#FF0000" },
    ],
    quickLookImages: [
      "https://images.unsplash.com/photo-1610260408226-5b62b70f0fa0?q=80&w=600&auto=format&fit=crop",
    ],
    dimensions: "Box Size: 12x8x4 inches",
    category: "Birthday",
    createdAt: new Date().toISOString(),
  },
  {
    id: "gb-3",
    name: "Custom Event Box",
    price: "From Rs. 5,000",
    description: "Fully customizable gift box tailored specifically for your special occasion with choice of colors, treats, and gifts.",
    image: "https://images.unsplash.com/photo-1512413914594-522f281e0186?q=80&w=600&auto=format&fit=crop",
    badge: "Custom",
    materials: ["Your Choice", "Personalized Items"],
    swatches: [{ name: "Custom", color: "#000000" }],
    quickLookImages: [
      "https://images.unsplash.com/photo-1512413914594-522f281e0186?q=80&w=600&auto=format&fit=crop",
    ],
    dimensions: "Custom Sizes Available",
    category: "Custom",
    createdAt: new Date().toISOString(),
  },
]

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify(initialProducts, null, 2), "utf-8")
  }
}

function ensureOrdersFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (!fs.existsSync(ordersFilePath)) {
    fs.writeFileSync(ordersFilePath, JSON.stringify([], null, 2), "utf-8")
  }
}

// ---------------- PRODUCTS ----------------

export async function getProducts(): Promise<Product[]> {
  const db = getFirestore()
  if (db) {
    try {
      const snapshot = await db.collection("products").orderBy("createdAt", "desc").get()
      if (!snapshot.empty) {
        return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Product)
      }
      // Seed initial products if collection is empty
      const batch = db.batch()
      for (const p of initialProducts) {
        const ref = db.collection("products").doc(p.id)
        batch.set(ref, p)
      }
      await batch.commit()
      return initialProducts
    } catch (error) {
      console.error("Firestore getProducts error, falling back to local file:", error)
    }
  }

  ensureDataFile()
  try {
    const raw = fs.readFileSync(dataFilePath, "utf-8")
    return JSON.parse(raw) as Product[]
  } catch (e) {
    return initialProducts
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const db = getFirestore()
  if (db) {
    try {
      const doc = await db.collection("products").doc(id).get()
      if (doc.exists) {
        return { id: doc.id, ...doc.data() } as Product
      }
      return null
    } catch (error) {
      console.error("Firestore getProductById error, falling back to local file:", error)
    }
  }

  const products = await getProducts()
  return products.find((p) => p.id === id) || null
}

export async function createProduct(data: Omit<Product, "id" | "createdAt">): Promise<Product> {
  const newProduct: Product = {
    ...data,
    id: `gb-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }

  const db = getFirestore()
  if (db) {
    try {
      await db.collection("products").doc(newProduct.id).set(newProduct)
      return newProduct
    } catch (error) {
      console.error("Firestore createProduct error, falling back to local file:", error)
    }
  }

  ensureDataFile()
  const products = await getProducts()
  products.unshift(newProduct)
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), "utf-8")
  return newProduct
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  const db = getFirestore()
  if (db) {
    try {
      const docRef = db.collection("products").doc(id)
      await docRef.set(data, { merge: true })
      const updated = await docRef.get()
      return { id: updated.id, ...updated.data() } as Product
    } catch (error) {
      console.error("Firestore updateProduct error, falling back to local file:", error)
    }
  }

  ensureDataFile()
  const products = await getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return null

  products[index] = { ...products[index], ...data }
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), "utf-8")
  return products[index]
}

export async function deleteProduct(id: string): Promise<boolean> {
  const db = getFirestore()
  if (db) {
    try {
      await db.collection("products").doc(id).delete()
      return true
    } catch (error) {
      console.error("Firestore deleteProduct error, falling back to local file:", error)
    }
  }

  ensureDataFile()
  const products = await getProducts()
  const filtered = products.filter((p) => p.id !== id)
  if (filtered.length === products.length) return false

  fs.writeFileSync(dataFilePath, JSON.stringify(filtered, null, 2), "utf-8")
  return true
}

// ---------------- ORDERS ----------------

export async function getOrders(): Promise<Order[]> {
  const db = getFirestore()
  if (db) {
    try {
      const snapshot = await db.collection("orders").orderBy("createdAt", "desc").get()
      return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Order)
    } catch (error) {
      console.error("Firestore getOrders error, falling back to local file:", error)
    }
  }

  ensureOrdersFile()
  try {
    const raw = fs.readFileSync(ordersFilePath, "utf-8")
    return JSON.parse(raw) as Order[]
  } catch (e) {
    return []
  }
}

export async function createOrder(data: Omit<Order, "id" | "createdAt" | "status">): Promise<Order> {
  const newOrder: Order = {
    ...data,
    id: `ORD-${Date.now().toString().slice(-6)}`,
    status: "Pending",
    createdAt: new Date().toISOString(),
  }

  const db = getFirestore()
  if (db) {
    try {
      await db.collection("orders").doc(newOrder.id).set(newOrder)
      return newOrder
    } catch (error) {
      console.error("Firestore createOrder error, falling back to local file:", error)
    }
  }

  ensureOrdersFile()
  const orders = await getOrders()
  orders.unshift(newOrder)
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), "utf-8")
  return newOrder
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<Order | null> {
  const db = getFirestore()
  if (db) {
    try {
      const docRef = db.collection("orders").doc(id)
      await docRef.update({ status })
      const updated = await docRef.get()
      return { id: updated.id, ...updated.data() } as Order
    } catch (error) {
      console.error("Firestore updateOrderStatus error, falling back to local file:", error)
    }
  }

  ensureOrdersFile()
  const orders = await getOrders()
  const index = orders.findIndex((o) => o.id === id)
  if (index === -1) return null

  orders[index].status = status
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), "utf-8")
  return orders[index]
}

// ---------------- COLLECTIONS ----------------

export interface Collection {
  id: string
  name: string
  image: string
  count: string
  link?: string
  createdAt: string
}

const collectionsFilePath = path.join(dataDir, "collections.json")

const initialCollections: Collection[] = [
  {
    id: "col-1",
    name: "BIRTHDAY SPECIALS",
    image: "https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?q=80&w=600&auto=format&fit=crop",
    count: "24 options",
    link: "/shop?category=birthday",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-2",
    name: "ANNIVERSARY BOXES",
    image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?q=80&w=600&auto=format&fit=crop",
    count: "18 options",
    link: "/shop?category=anniversary",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-3",
    name: "CUSTOM MEMORIES",
    image: "https://images.unsplash.com/photo-1610260408226-5b62b70f0fa0?q=80&w=600&auto=format&fit=crop",
    count: "Fully Custom",
    link: "/custom-requests",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-4",
    name: "CHOCOLATE BOUQUETS",
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop",
    count: "12 options",
    link: "/shop?category=birthday",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-5",
    name: "CORPORATE GIFTS",
    image: "https://images.unsplash.com/photo-1574626154143-6902263d9061?q=80&w=600&auto=format&fit=crop",
    count: "Bulk Orders",
    link: "/shop?category=corporate",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-6",
    name: "GIFTS FOR HIM",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop",
    count: "15 options",
    link: "/shop",
    createdAt: new Date().toISOString(),
  },
  {
    id: "col-7",
    name: "GIFTS FOR HER",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=600&auto=format&fit=crop",
    count: "20 options",
    link: "/shop",
    createdAt: new Date().toISOString(),
  },
]

function ensureCollectionsFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (!fs.existsSync(collectionsFilePath)) {
    fs.writeFileSync(collectionsFilePath, JSON.stringify(initialCollections, null, 2), "utf-8")
  }
}

export async function getCollections(): Promise<Collection[]> {
  const db = getFirestore()
  if (db) {
    try {
      const snapshot = await db.collection("collections").orderBy("createdAt", "asc").get()
      if (!snapshot.empty) {
        return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Collection)
      }
      const batch = db.batch()
      for (const c of initialCollections) {
        const ref = db.collection("collections").doc(c.id)
        batch.set(ref, c)
      }
      await batch.commit()
      return initialCollections
    } catch (error) {
      console.error("Firestore getCollections error, falling back to local file:", error)
    }
  }

  ensureCollectionsFile()
  try {
    const raw = fs.readFileSync(collectionsFilePath, "utf-8")
    return JSON.parse(raw) as Collection[]
  } catch (e) {
    return initialCollections
  }
}

export async function createCollection(data: Omit<Collection, "id" | "createdAt">): Promise<Collection> {
  const newCol: Collection = {
    ...data,
    id: `col-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }

  const db = getFirestore()
  if (db) {
    try {
      await db.collection("collections").doc(newCol.id).set(newCol)
      return newCol
    } catch (error) {
      console.error("Firestore createCollection error, falling back to local file:", error)
    }
  }

  ensureCollectionsFile()
  const cols = await getCollections()
  cols.push(newCol)
  fs.writeFileSync(collectionsFilePath, JSON.stringify(cols, null, 2), "utf-8")
  return newCol
}

export async function updateCollection(id: string, data: Partial<Collection>): Promise<Collection | null> {
  const db = getFirestore()
  if (db) {
    try {
      const docRef = db.collection("collections").doc(id)
      await docRef.set(data, { merge: true })
      const updated = await docRef.get()
      return { id: updated.id, ...updated.data() } as Collection
    } catch (error) {
      console.error("Firestore updateCollection error, falling back to local file:", error)
    }
  }

  ensureCollectionsFile()
  const cols = await getCollections()
  const index = cols.findIndex((c) => c.id === id)
  if (index === -1) return null

  cols[index] = { ...cols[index], ...data }
  fs.writeFileSync(collectionsFilePath, JSON.stringify(cols, null, 2), "utf-8")
  return cols[index]
}

export async function deleteCollection(id: string): Promise<boolean> {
  const db = getFirestore()
  if (db) {
    try {
      await db.collection("collections").doc(id).delete()
      return true
    } catch (error) {
      console.error("Firestore deleteCollection error, falling back to local file:", error)
    }
  }

  ensureCollectionsFile()
  const cols = await getCollections()
  const filtered = cols.filter((c) => c.id !== id)
  if (filtered.length === cols.length) return false

  fs.writeFileSync(collectionsFilePath, JSON.stringify(filtered, null, 2), "utf-8")
  return true
}

