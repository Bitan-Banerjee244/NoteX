import React from "react";
import { Card, CardContent } from "./ui/card";
import { CheckCircle2, CircleDot, Clock, FileText } from "lucide-react";

const stats = [
  {
    title: "Total Notes",
    value: "06",
    icon: FileText,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Pending",
    value: "02",
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    title: "Ongoing",
    value: "02",
    icon: CircleDot,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Completed",
    value: "02",
    icon: CheckCircle2,
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
];

function StatSection() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.title}
            className="bg-zinc-900/60 border-zinc-800 rounded-2xl hover:border-zinc-700 transition-colors"
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-zinc-400">{stat.title}</p>

                <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                  <Icon size={19} className={stat.color} />
                </div>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </h2>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default StatSection;
