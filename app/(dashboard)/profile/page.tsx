"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Shield, User } from "lucide-react";

export default function ProfilePage() {
  const [privacyLevel, setPrivacyLevel] = useState("friends");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

        <div className="grid gap-6">
          {/* Profile Info */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="" />
                  <AvatarFallback>
                    <User className="h-10 w-10" />
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline">Change Avatar</Button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input defaultValue="johndoe" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" defaultValue="john@example.com" />
              </div>

              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea
                  placeholder="Tell others about your journey..."
                  defaultValue="On my recovery journey and loving the process!"
                />
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Input placeholder="City, State" />
              </div>
            </CardContent>
          </Card>

          {/* Recovery Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Recovery Settings</CardTitle>
              <CardDescription>Track your recovery journey</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Sobriety Date</Label>
                <Input type="date" defaultValue="2024-11-10" />
              </div>

              <div className="space-y-2">
                <Label>Recovery Goals</Label>
                <Textarea
                  placeholder="What are your recovery goals?"
                  defaultValue="Stay sober, build healthy habits, connect with others"
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <CardTitle>Privacy Settings</CardTitle>
              </div>
              <CardDescription>Control who can see your information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Default Privacy Level</Label>
                <div className="flex gap-2">
                  <Button
                    variant={privacyLevel === "private" ? "default" : "outline"}
                    onClick={() => setPrivacyLevel("private")}
                  >
                    Private
                  </Button>
                  <Button
                    variant={privacyLevel === "friends" ? "default" : "outline"}
                    onClick={() => setPrivacyLevel("friends")}
                  >
                    Friends Only
                  </Button>
                  <Button
                    variant={privacyLevel === "public" ? "default" : "outline"}
                    onClick={() => setPrivacyLevel("public")}
                  >
                    Public
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show sobriety date</p>
                    <p className="text-sm text-muted-foreground">Display your recovery timeline</p>
                  </div>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show location</p>
                    <p className="text-sm text-muted-foreground">Help connect with nearby community</p>
                  </div>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button size="lg" className="w-full md:w-auto">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
