import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categories, products } from "../lib/catalog";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();

  const categoryBySlug = new Map<string, string>();
  for (const category of categories) {
    const created = await prisma.category.create({
      data: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image,
        position: category.position
      }
    });
    categoryBySlug.set(category.slug, created.id);
  }

  for (const product of products) {
    await prisma.product.create({
      data: {
        sku: product.sku,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        description: product.description,
        price: product.price,
        compareAt: product.compareAt,
        tags: product.tags,
        isFeatured: product.isFeatured,
        isNew: product.isNew,
        isSale: product.isSale,
        categoryId: categoryBySlug.get(product.categorySlug)!,
        images: {
          create: product.images.map((image, position) => ({
            url: image,
            alt: `${product.name} image ${position + 1}`,
            position
          }))
        },
        variants: {
          create: product.variants.map((variant) => ({
            sku: `${product.sku}-${variant.color}-${variant.size}`.replace(/\s+/g, "-").toUpperCase(),
            color: variant.color,
            size: variant.size,
            stock: variant.stock
          }))
        },
        reviews: {
          create: [
            { author: "Nadia", rating: 5, body: "Coupe confortable, finitions propres et livraison rapide." },
            { author: "Salma", rating: 4, body: "Jolie matiere et taille conforme. Je recommande." }
          ]
        }
      }
    });
  }

  await prisma.coupon.createMany({
    data: [
      { code: "WELCOME10", description: "10% sur la premiere commande", percentOff: 10 },
      { code: "TATIYANA20", description: "20% sur les selections speciales", percentOff: 20 }
    ]
  });

  await prisma.user.create({
    data: {
      name: "Admin TATIYANA",
      email: "admin@tatiyana.test",
      phone: "0600000000",
      role: "ADMIN",
      passwordHash: await bcrypt.hash("password123", 10)
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
