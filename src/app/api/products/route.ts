import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const PRODUCTS_DIR = path.join(process.cwd(), "content/products");

async function ensureDir() {
  try {
    await fs.mkdir(PRODUCTS_DIR, { recursive: true });
  } catch {
    // directory exists
  }
}

export async function GET() {
  try {
    await ensureDir();
    const files = await fs.readdir(PRODUCTS_DIR);
    const products = [];
    for (const file of files) {
      if (file.endsWith(".json")) {
        const content = await fs.readFile(path.join(PRODUCTS_DIR, file), "utf-8");
        products.push(JSON.parse(content));
      }
    }
    products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return NextResponse.json({ products, success: true });
  } catch (error) {
    console.error("Products GET error:", error);
    return NextResponse.json({ products: [], success: false });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDir();
    const product = await request.json();
    const filePath = path.join(PRODUCTS_DIR, `${product.id}.json`);
    await fs.writeFile(filePath, JSON.stringify(product, null, 2));
    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("Products POST error:", error);
    return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    const filePath = path.join(PRODUCTS_DIR, `${id}.json`);
    await fs.unlink(filePath);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Products DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
