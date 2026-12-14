export type ServiceIcon = "smartphone" | "server" | "wifi" | "headphones";

export interface ServiceConfig {
  title: string;
  icon: ServiceIcon;
  gradient: string;
  href: string;
  badge?: string;
}

export const serviceConfig: ServiceConfig[] = [
  {
    title: "Avanto",
    icon: "smartphone",
    gradient: "bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700",
    href: "/avanto",
    badge: "Ready",
  },
  {
    title: "Eswop",
    icon: "server",
    gradient: "bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700",
    href: "/eswop",
    badge: "Coming Soon",
  },
  {
    title: "IOT PAD ACC",
    icon: "headphones",
    gradient: "bg-gradient-to-br from-amber-500 via-orange-500 to-red-600",
    href: "/iot-pad-acc",
    badge: "Coming Soon",
  },
];