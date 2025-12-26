"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Globe, Users, Lock } from "lucide-react";

export default function CommunityPage() {
  const [posts, setPosts] = useState([
    {
      id: "1",
      author: "Sarah M.",
      avatar: "",
      content: "Just hit 30 days! Feeling stronger every day. The meal planning feature has been a game changer for me.",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 5,
      privacy: "public",
    },
    {
      id: "2",
      author: "Mike T.",
      avatar: "",
      content: "Anyone have good breakfast ideas? Trying to stay healthy but running out of options.",
      timestamp: "5 hours ago",
      likes: 12,
      comments: 8,
      privacy: "friends",
    },
  ]);

  const [newPost, setNewPost] = useState("");
  const [privacy, setPrivacy] = useState("friends");

  const handleCreatePost = () => {
    if (!newPost.trim()) return;

    const post = {
      id: Date.now().toString(),
      author: "You",
      avatar: "",
      content: newPost,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      privacy,
    };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Community</h1>

        {/* Create Post Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Share with the community</CardTitle>
            <CardDescription>Your privacy is important. Choose who can see your post.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="What's on your mind? Share your progress, ask a question, or offer support..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="min-h-[100px]"
            />
            <div className="flex gap-2 mt-4">
              <Button
                size="sm"
                variant={privacy === "private" ? "default" : "outline"}
                onClick={() => setPrivacy("private")}
              >
                <Lock className="h-4 w-4 mr-2" />
                Private
              </Button>
              <Button
                size="sm"
                variant={privacy === "friends" ? "default" : "outline"}
                onClick={() => setPrivacy("friends")}
              >
                <Users className="h-4 w-4 mr-2" />
                Friends
              </Button>
              <Button
                size="sm"
                variant={privacy === "public" ? "default" : "outline"}
                onClick={() => setPrivacy("public")}
              >
                <Globe className="h-4 w-4 mr-2" />
                Public
              </Button>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleCreatePost} className="w-full">
              Post
            </Button>
          </CardFooter>
        </Card>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.author[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    {post.privacy === "private" && <Lock className="h-3 w-3" />}
                    {post.privacy === "friends" && <Users className="h-3 w-3" />}
                    {post.privacy === "public" && <Globe className="h-3 w-3" />}
                    {post.privacy}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p>{post.content}</p>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4 mr-2" />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  {post.comments}
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
