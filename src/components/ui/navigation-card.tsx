"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Smartphone,
  Server,
  Wifi,
  Headphones,
} from "lucide-react";

interface NavigationCardProps {
  title: string;
  icon: "smartphone" | "server" | "wifi" | "headphones";
  gradient: string;
  href: string;
  badge?: string;
}

function renderIcon(icon: "smartphone" | "server" | "wifi" | "headphones") {
  switch (icon) {
    case "smartphone":
      return <Smartphone className="w-8 h-8 text-white" />;
    case "server":
      return <Server className="w-8 h-8 text-white" />;
    case "wifi":
      return <Wifi className="w-8 h-8 text-white" />;
    case "headphones":
      return <Headphones className="w-8 h-8 text-white" />;
  }
}

export function NavigationCard({
  title,
  icon,
  gradient,
  href,
  badge,
}: NavigationCardProps) {
  return (
    <Card
      className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${gradient}`}
      style={{ minHeight: "160px" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10" />
      <CardContent className="relative flex flex-col items-center justify-center p-6 text-center h-full">
        <div className="mb-4 p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
          {renderIcon(icon)}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        {badge && (
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            {badge}
          </Badge>
        )}
      </CardContent>
      <Link
        href={href}
        className="absolute inset-0 -m-4 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        aria-label={`Go to ${title}`}
      />
    </Card>
  );
}