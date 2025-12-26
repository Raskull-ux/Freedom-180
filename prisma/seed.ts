import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create sample recipes
  const recipes = await Promise.all([
    prisma.recipe.create({
      data: {
        name: "Protein-Packed Breakfast Bowl",
        description: "High-protein breakfast to start your day right",
        ingredients: JSON.stringify([
          "2 eggs",
          "1 cup Greek yogurt",
          "1/2 cup oats",
          "1/4 cup berries",
          "1 tbsp honey",
          "Handful of nuts",
        ]),
        instructions: JSON.stringify([
          "Cook eggs to your liking",
          "Mix oats with Greek yogurt",
          "Top with berries, nuts, and honey",
          "Serve eggs on the side",
        ]),
        prepTime: 10,
        cookTime: 5,
        servings: 1,
        category: "Breakfast",
        nutrition: JSON.stringify({
          calories: 450,
          protein: 35,
          carbs: 45,
          fat: 15,
        }),
        affiliateLinks: JSON.stringify({
          "Greek Yogurt": "https://www.amazon.com/dp/B00EXAMPLE?tag=your-tag-20",
          "Organic Oats": "https://www.amazon.com/dp/B00EXAMPLE2?tag=your-tag-20",
        }),
      },
    }),
    prisma.recipe.create({
      data: {
        name: "Grilled Chicken Salad",
        description: "Fresh and healthy lunch option",
        ingredients: JSON.stringify([
          "6 oz chicken breast",
          "Mixed greens",
          "Cherry tomatoes",
          "Cucumber",
          "Olive oil",
          "Lemon juice",
        ]),
        instructions: JSON.stringify([
          "Grill chicken breast until cooked through",
          "Chop vegetables",
          "Combine greens and vegetables",
          "Slice chicken and place on top",
          "Dress with olive oil and lemon juice",
        ]),
        prepTime: 15,
        cookTime: 15,
        servings: 2,
        category: "Lunch",
        nutrition: JSON.stringify({
          calories: 350,
          protein: 40,
          carbs: 15,
          fat: 12,
        }),
      },
    }),
    prisma.recipe.create({
      data: {
        name: "Salmon with Roasted Vegetables",
        description: "Omega-3 rich dinner for recovery",
        ingredients: JSON.stringify([
          "6 oz salmon fillet",
          "Broccoli",
          "Bell peppers",
          "Sweet potato",
          "Olive oil",
          "Garlic",
        ]),
        instructions: JSON.stringify([
          "Preheat oven to 400°F",
          "Cut vegetables and toss with olive oil",
          "Roast vegetables for 20 minutes",
          "Season salmon and bake for 12-15 minutes",
          "Serve together",
        ]),
        prepTime: 10,
        cookTime: 25,
        servings: 2,
        category: "Dinner",
        nutrition: JSON.stringify({
          calories: 450,
          protein: 35,
          carbs: 30,
          fat: 20,
        }),
      },
    }),
  ]);

  console.log(`✅ Created ${recipes.length} recipes`);

  // Create sample products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: "Premium Whey Protein Powder",
        description: "High-quality protein for muscle recovery",
        category: "Nutrition",
        amazonASIN: "B00J074W94",
        affiliateLink:
          "https://www.amazon.com/dp/B00J074W94?tag=your-tag-20",
        price: "$39.99",
      },
    }),
    prisma.product.create({
      data: {
        name: "Resistance Bands Set",
        description: "Perfect for home workouts",
        category: "Fitness",
        amazonASIN: "B01AVDVHTI",
        affiliateLink:
          "https://www.amazon.com/dp/B01AVDVHTI?tag=your-tag-20",
        price: "$24.99",
      },
    }),
    prisma.product.create({
      data: {
        name: "Recovery Journal",
        description: "Guided journal for daily reflection",
        category: "Recovery",
        amazonASIN: "B08X6G4Z7M",
        affiliateLink:
          "https://www.amazon.com/dp/B08X6G4Z7M?tag=your-tag-20",
        price: "$14.99",
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  console.log("🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
