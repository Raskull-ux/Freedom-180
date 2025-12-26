"use client";

import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ExternalLink, Star, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function ProductsPage() {
  const products = [
    {
      id: "1",
      name: "Premium Protein Powder - Chocolate",
      category: "Nutrition",
      price: "$39.99",
      rating: 4.8,
      reviews: 2547,
      description: "High-quality whey protein isolate for muscle recovery and wellness",
      asin: "B00J074W94",
      affiliateTag: "your-tag-20",
    },
    {
      id: "2",
      name: "Resistance Bands Set",
      category: "Fitness",
      price: "$24.99",
      rating: 4.6,
      reviews: 1832,
      description: "5-piece resistance band set for home workouts",
      asin: "B01AVDVHTI",
      affiliateTag: "your-tag-20",
    },
    {
      id: "3",
      name: "Daily Multivitamin",
      category: "Wellness",
      price: "$19.99",
      rating: 4.7,
      reviews: 3421,
      description: "Complete multivitamin for daily health support",
      asin: "B002RL8FCU",
      affiliateTag: "your-tag-20",
    },
    {
      id: "4",
      name: "Yoga Mat - Extra Thick",
      category: "Fitness",
      price: "$29.99",
      rating: 4.9,
      reviews: 5123,
      description: "Non-slip yoga mat perfect for meditation and exercise",
      asin: "B07HNXK7XG",
      affiliateTag: "your-tag-20",
    },
    {
      id: "5",
      name: "Meal Prep Containers Set",
      category: "Nutrition",
      price: "$22.99",
      rating: 4.5,
      reviews: 2156,
      description: "BPA-free meal prep containers, microwave safe",
      asin: "B01MSSF6VX",
      affiliateTag: "your-tag-20",
    },
    {
      id: "6",
      name: "Recovery Journal",
      category: "Recovery",
      price: "$14.99",
      rating: 4.8,
      reviews: 892,
      description: "Guided journal for daily reflection and recovery tracking",
      asin: "B08X6G4Z7M",
      affiliateTag: "your-tag-20",
    },
  ];

  const categories = ["All", "Fitness", "Nutrition", "Wellness", "Recovery"];

  const getAffiliateLink = (asin: string, tag: string) => {
    return `https://www.amazon.com/dp/${asin}?tag=${tag}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Recommended Products</h1>
          <p className="text-muted-foreground">
            Curated products to support your recovery and fitness journey
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button key={category} variant="outline" size="sm">
              {category}
            </Button>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input placeholder="Search products..." className="max-w-md" />
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="flex flex-col">
              <CardHeader>
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-md mb-4 flex items-center justify-center">
                  <ShoppingCart className="h-16 w-16 text-white opacity-50" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">{product.category}</div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{product.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{product.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <div className="flex items-center justify-between w-full">
                  <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                </div>
                <a
                  href={getAffiliateLink(product.asin, product.affiliateTag)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button className="w-full">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Buy on Amazon
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <p className="text-xs text-muted-foreground text-center">
                  As an Amazon Associate, we earn from qualifying purchases
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Info Banner */}
        <Card className="mt-8 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>Why These Products?</CardTitle>
            <CardDescription className="text-blue-900 dark:text-blue-100">
              We carefully select products that support recovery, wellness, and fitness goals.
              All product recommendations are based on quality, reviews, and community feedback.
              When you purchase through our links, you support Freedom 180 at no extra cost to you.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
