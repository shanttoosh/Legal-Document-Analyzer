
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    value: "10M+",
    label: "Documents Verified",
    description: "Processed securely",
    icon: "📄",
  },
  {
    value: "99.8%",
    label: "Accuracy Rate",
    description: "Industry leading",
    icon: "🎯",
  },
  {
    value: "<10s",
    label: "Average Processing",
    description: "Lightning fast results",
    icon: "⚡",
  },
  {
    value: "150+",
    label: "Countries Supported",
    description: "Global coverage",
    icon: "🌍",
  },
];

const Stats = () => {
  return (
    <div className="py-16 bg-legal-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm border-white/20 text-center group hover:bg-white/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-legal-100 font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-legal-200 text-sm">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
