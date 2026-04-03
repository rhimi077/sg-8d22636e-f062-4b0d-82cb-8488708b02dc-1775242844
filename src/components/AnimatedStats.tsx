"use client";

import { useEffect, useState } from "react";
import { MapPin, Compass, Clock } from "lucide-react";

interface StatProps {
  icon: React.ComponentType<{ className?: string }>;
  end: number;
  label: string;
  suffix?: string;
}

function AnimatedStat({ icon: Icon, end, label, suffix = "" }: StatProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-2xl shadow-sm border border-border hover:shadow-lg transition-shadow">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <div className="text-center">
        <div className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
          {count}
          {suffix}
        </div>
        <div className="text-muted-foreground font-medium">{label}</div>
      </div>
    </div>
  );
}

export function AnimatedStats() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedStat icon={MapPin} end={34} label="Provinces to Explore" />
          <AnimatedStat icon={Compass} end={100} label="Amazing Destinations" suffix="+" />
          <AnimatedStat icon={Clock} end={5000} label="Years of History" suffix="+" />
        </div>
      </div>
    </section>
  );
}