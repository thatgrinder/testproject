import prisma from './prismaClient.js';

async function main() {
  // Supprime les données existantes (utile pour dev)
  await prisma.cartItem.deleteMany().catch(()=>{});
  await prisma.cart.deleteMany().catch(()=>{});
  await prisma.orderItem.deleteMany().catch(()=>{});
  await prisma.order.deleteMany().catch(()=>{});
  await prisma.product.deleteMany().catch(()=>{});
  await prisma.user.deleteMany().catch(()=>{});

  // Crée un user
  const user = await prisma.user.create({
    data: {
      username: 'amine',
      email: 'amine@example.com',
      passwordHash: '$2b$10$examplehash', // en dev ; en prod, hacher avec bcrypt
      address: 'Fès, Maroc'
    }
  });

  // Crée des produits
  const products = await Promise.all([
    prisma.product.create({
      data: {
        sku: 'SKU-001',
        name: 'Clavier mécanique RGB',
        description: 'Clavier gaming, switches tactiles.',
        quantity: 10,
        price: "79.99",
        imageUrl: '/assets/keyboard.jpg'
      }
    }),
    prisma.product.create({
      data: {
        sku: 'SKU-002',
        name: 'Souris gaming',
        description: 'Souris haute précision 16000 DPI.',
        quantity: 20,
        price: "49.50",
        imageUrl: '/assets/mouse.jpg'
      }
    }),
    prisma.product.create({
      data: {
        sku: 'SKU-003',
        name: 'Tapis de souris XL',
        description: 'Grand tapis anti-dérapant.',
        quantity: 30,
        price: "19.90",
        imageUrl: '/assets/mousepad.jpg'
      }
    })
  ]);

  // Crée un panier pour l'utilisateur et ajoute un item
  const cart = await prisma.cart.create({
    data: { userId: user.id }
  });

  await prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId: products[0].id,
      quantity: 1
    }
  });

  console.log('Seed terminé ✅');
  console.log({ user, products, cart });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
