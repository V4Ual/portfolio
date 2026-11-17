import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const image = await prisma.blogImage.findUnique({
      where: { id },
      select: { url: true },
    });

    if (!image || !image.url) {
      return new NextResponse("Image not found", { status: 404 });
    }

    // Redirect requests to the Cloudinary CDN URL with cache headers
    return NextResponse.redirect(image.url, {
      status: 307,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error redirecting image to Cloudinary CDN:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const image = await prisma.blogImage.findUnique({
      where: { id },
      select: { id: true, publicId: true },
    });

    if (!image) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    // Destroy asset on Cloudinary if publicId exists
    if (image.publicId) {
      await deleteCloudinaryAsset(image.publicId);
    }

    // Delete record from PostgreSQL
    await prisma.blogImage.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error deleting image:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete image." },
      { status: 500 }
    );
  }
}
