import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, Calendar, ShoppingBag, MessageCircle, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Freedom 180
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Recovery & Fitness Coach - Next Level Recovery for those who want Privacy
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card>
            <CardHeader>
              <Heart className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Recovery Tracking</CardTitle>
              <CardDescription>
                Track your journey with daily check-ins, mood logs, and milestone celebrations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Private Community</CardTitle>
              <CardDescription>
                Connect with others in a safe, supportive environment like Nextdoor for recovery
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Calendar className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>Meal Planning</CardTitle>
              <CardDescription>
                Plan healthy meals, save recipes, and get shopping lists with helpful product links
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <MessageCircle className="h-8 w-8 text-orange-600 mb-2" />
              <CardTitle>AI Coach</CardTitle>
              <CardDescription>
                Get personalized support and guidance 24/7 from your AI recovery coach
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <ShoppingBag className="h-8 w-8 text-pink-600 mb-2" />
              <CardTitle>Product Recommendations</CardTitle>
              <CardDescription>
                Discover helpful fitness, nutrition, and wellness products curated for recovery
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Privacy First</CardTitle>
              <CardDescription>
                Your data is yours. Control your privacy settings and share only what you want
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-500 to-purple-600 border-0">
            <CardHeader>
              <CardTitle className="text-white text-2xl">
                Ready to start your Freedom 180 journey?
              </CardTitle>
              <CardDescription className="text-blue-100">
                Join a community that understands. Track your progress. Find your freedom.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  Create Free Account
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
