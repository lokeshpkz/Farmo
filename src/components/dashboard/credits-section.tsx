"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, TrendingUp, TrendingDown, Hourglass, BarChart } from "lucide-react";
import type { TrackingData } from "@/lib/types";

interface CreditStatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

function CreditStatCard({ title, value, icon }: CreditStatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

export function CreditsSection({ credits }: { credits: TrackingData | null }) {
    if (!credits) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                {[...Array(5)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                             <div className="h-4 bg-muted rounded w-24"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-8 bg-muted rounded w-16"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <CreditStatCard title="Starting Credits" value={credits.startingCredits} icon={<Coins className="h-4 w-4" />} />
      <CreditStatCard title="Today Earned" value={credits.todayEarned} icon={<BarChart className="h-4 w-4" />} />
      <CreditStatCard title="Remaining" value={credits.remaining} icon={<Hourglass className="h-4 w-4" />} />
      <CreditStatCard title="Success Count" value={credits.successCount} icon={<TrendingUp className="h-4 w-4" />} />
      <CreditStatCard title="Fail Count" value={credits.failCount} icon={<TrendingDown className="h-4 w-4" />} />
    </div>
  );
}
