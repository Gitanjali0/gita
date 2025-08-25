import { LoginForm } from "@/components/login-form";
import { Logo } from "@/components/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="flex-1 flex items-center justify-center p-4 bg-grid-slate-100 dark:bg-grid-slate-900">
       <div className="w-full max-w-md">
         <div className="flex justify-center mb-6">
            <Logo />
         </div>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-2xl">Welcome Back!</CardTitle>
            <CardDescription>
              Sign in to your ScoreSage account to view your dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
       </div>
    </main>
  );
}
