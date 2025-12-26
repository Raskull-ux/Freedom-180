"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Plus, ShoppingBag, Clock, Users } from "lucide-react";
import Link from "next/link";

export default function MealsPage() {
  const [mealPlans] = useState([
    {
      id: "1",
      name: "Healthy Week",
      description: "Balanced meals for recovery and wellness",
      startDate: "Dec 25, 2024",
      meals: 21,
    },
    {
      id: "2",
      name: "Quick & Easy",
      description: "Fast meals for busy days",
      startDate: "Jan 1, 2025",
      meals: 14,
    },
  ]);

  const [recipes] = useState([
    {
      id: "1",
      name: "Protein-Packed Breakfast Bowl",
      category: "Breakfast",
      prepTime: 15,
      servings: 2,
      image: null,
    },
    {
      id: "2",
      name: "Grilled Chicken Salad",
      category: "Lunch",
      prepTime: 25,
      servings: 4,
    },
    {
      id: "3",
      name: "Salmon with Roasted Vegetables",
      category: "Dinner",
      prepTime: 35,
      servings: 2,
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Meal Planning</h1>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Meal Plan
          </Button>
        </div>

        {/* Meal Plans */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Your Meal Plans</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {mealPlans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {plan.startDate}
                    </div>
                    <div className="flex items-center gap-1">
                      <ShoppingBag className="h-4 w-4" />
                      {plan.meals} meals
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button variant="outline" className="flex-1">View Plan</Button>
                  <Button variant="outline" className="flex-1">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Shopping List
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Recipe Library */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Recipe Library</h2>
            <div className="flex gap-2">
              <Input placeholder="Search recipes..." className="w-64" />
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Recipe
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <Card key={recipe.id}>
                <CardHeader>
                  <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 rounded-md mb-4 flex items-center justify-center">
                    <ShoppingBag className="h-16 w-16 text-white opacity-50" />
                  </div>
                  <CardTitle className="text-lg">{recipe.name}</CardTitle>
                  <CardDescription>{recipe.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {recipe.prepTime}min
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {recipe.servings} servings
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button variant="outline" className="flex-1">View Recipe</Button>
                  <Button variant="outline" className="flex-1">
                    <Plus className="mr-2 h-4 w-4" />
                    Add to Plan
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Shopping List Preview */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>This Week's Shopping List</CardTitle>
            <CardDescription>Ingredients needed for your meal plans</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">Proteins</h3>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span>Chicken breast (2 lbs)</span>
                    <Link href="/products" className="text-blue-600 text-xs ml-auto">
                      Buy on Amazon
                    </Link>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span>Salmon fillets (1 lb)</span>
                    <Link href="/products" className="text-blue-600 text-xs ml-auto">
                      Buy on Amazon
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Vegetables</h3>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span>Mixed greens (2 bags)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span>Bell peppers (4)</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <ShoppingBag className="mr-2 h-4 w-4" />
              View Full Shopping List
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
