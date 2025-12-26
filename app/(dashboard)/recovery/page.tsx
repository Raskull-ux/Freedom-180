"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Heart, TrendingUp, Award } from "lucide-react";
import { getDaysSince } from "@/lib/utils";

export default function RecoveryPage() {
  const [mood, setMood] = useState(7);
  const [cravingLevel, setCravingLevel] = useState(2);
  const [notes, setNotes] = useState("");

  const sobrietyDate = new Date("2024-11-10");
  const daysSober = getDaysSince(sobrietyDate);

  const handleCheckIn = async () => {
    console.log("Check-in submitted:", { mood, cravingLevel, notes });
    setNotes("");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Recovery Tracking</h1>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
            <CardHeader>
              <Calendar className="h-8 w-8 mb-2" />
              <CardTitle className="text-3xl">{daysSober}</CardTitle>
              <CardDescription className="text-blue-100">Days Strong</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 mb-2 text-green-600" />
              <CardTitle>Mood Trend</CardTitle>
              <CardDescription>7 day average: 8.2/10</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Award className="h-8 w-8 mb-2 text-yellow-600" />
              <CardTitle>Milestones</CardTitle>
              <CardDescription>Next: 60 days (15 to go)</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Daily Check-in */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Daily Check-in</CardTitle>
            <CardDescription>How are you feeling today?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Mood (1-10)</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                  <button
                    key={value}
                    onClick={() => setMood(value)}
                    className={`w-10 h-10 rounded-full transition-colors ${
                      mood === value
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Craving Level (1-10)</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                  <button
                    key={value}
                    onClick={() => setCravingLevel(value)}
                    className={`w-10 h-10 rounded-full transition-colors ${
                      cravingLevel === value
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Notes</Label>
              <Textarea
                placeholder="How was your day? Any triggers, victories, or thoughts to record?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <Button onClick={handleCheckIn} className="w-full">
              <Heart className="mr-2 h-4 w-4" />
              Submit Check-in
            </Button>
          </CardContent>
        </Card>

        {/* Recent Logs */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Check-ins</CardTitle>
            <CardDescription>Your progress over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "Today", mood: 8, cravings: 2, notes: "Great day! Went to the gym." },
                { date: "Yesterday", mood: 7, cravings: 3, notes: "Felt tempted but stayed strong." },
                { date: "2 days ago", mood: 9, cravings: 1, notes: "Best day yet!" },
              ].map((log, i) => (
                <div key={i} className="border-l-4 border-blue-600 pl-4 py-2">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-semibold">{log.date}</p>
                    <div className="text-sm text-muted-foreground">
                      Mood: {log.mood}/10 | Cravings: {log.cravings}/10
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{log.notes}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
