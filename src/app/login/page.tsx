"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validUsernames = new Set([
    "WIT00106828","WIT00138938","WIT00138672","WIT00059728","WIT00138129",
    "WIT00108291","WIT00074915","WIT00137155","WIT00100806","WIT00043177",
    "WIT00000805","WIT00128179","WIT00127731","WIT00057840","WIT00117666",
    "WIT00136854","WIT00133922","WIT00133881","WIT00130599","WIT00113595",
    "WIT00122812","WIT00121869","WIT00061795","WIT00113648","WIT00113594",
    "WIT00102483","WIT00074901","WIT00052908","WIT00044946","WIT00044126",
    "WIT00138342","WIT00125189","WIT00129532","WIT00077968","WIT00074903",
    "WIT00121028","WIT00137438","WIT00130729","WIT00025046","WIT00017798",
    "WIT00128079","WIT00066053","WIT00006489","WIT00138943","WIT00136079",
    "WIT00132635","WIT00135691","WIT00120631","WIT00096474","WIT00096482",
    "WIT00119921","WIT00137876","WIT00138628","WIT00050554","WIT00136628",
    "WIT00111567","WIT00138538","WIT00137946","WIT00000840","WIT00050665",
    "WIT00131000","WIT00112821","WIT00121617","WIT00138590","WIT00132331",
    "WIT00138088","WIT00137632","WIT00137151","WIT00137083","WIT00123271",
    "WIT00109751","WIT00074692","WIT00044460","WIT00016459","WIT00093861",
    "WIT00017802","WIT00080450","WIT00134664","WIT00113731","WIT00138053",
    "WIT00118066","WIT00113137","WIT00135203","WIT00121865","WIT00115798",
    "WIT00138055","WIT00138552","WIT00104630","WIT00138629","WIT00058073",
    "WIT00132642","WIT00138348","WIT00138202","WIT00134342","WIT00134402",
    "WIT00108955","WIT00061793","WIT00099333","WIT00100379","WIT00135974",
    "WIT00123977","WIT00027514","WIT00135056","WIT00134137","WIT00108573",
    "WIT00027544","WIT00017824","WIT00106843","WIT00138569","WIT00014925",
    "WIT00138685","WIT00125054","WIT00137153","WIT00137948","WIT00133953",
    "WIT00131797","WIT00137971","WIT00047220","WIT00138682","WIT00061790",
    "WIT00134144","WIT00027547","WIT00056344"
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    if (validUsernames.has(username) && password === "123456") {
      document.cookie = `auth-token=logged-in; path=/; max-age=${60 * 60 * 24 * 7}`;
      router.push(redirect);
      router.refresh();
    } else {
      setError("Username atau password salah");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl inline-block">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Login</CardTitle>
          <CardDescription>Masuk untuk mengakses layanan</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="text-sm text-red-600 dark:text-red-400 text-center" role="alert">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                required
                disabled={loading}
                autoComplete="username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
                disabled={loading}
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Memproses..." : "Masuk"}
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}