import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Link } from "react-router"
import { toast } from "sonner"
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { AuthLayout } from "@/components/auth/auth-layout"

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(values: ForgotPasswordFormValues) {
    try {
      console.log(values)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsSubmitted(true)
      toast.success("Reset link sent to your email!")
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    }
  }

  if (isSubmitted) {
    return (
      <AuthLayout>
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">Check your email</h1>
            <p className="text-zinc-400">
              We've sent a password reset link to <span className="text-white font-medium">{form.getValues("email")}</span>
            </p>
          </div>
          <Button 
            asChild
            variant="outline" 
            className="w-full border-white/10 bg-transparent hover:bg-white/5 text-white"
          >
            <Link to="/login">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Link>
          </Button>
          <p className="text-sm text-zinc-500">
            Didn't receive the email?{" "}
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-[#5C6EFF] hover:underline font-medium"
            >
              Click to try again
            </button>
          </p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="space-y-2 text-center mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
        <p className="text-zinc-400">Enter your email and we'll send you a reset link</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                    <Input 
                      placeholder="name@example.com" 
                      className="pl-10 bg-white/5 border-white/10 focus-visible:ring-[#5C6EFF]"
                      {...field} 
                      value={field.value as string}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-[#5C6EFF] hover:bg-[#5C6EFF]/90 text-white font-semibold h-11"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Sending link..." : "Send Reset Link"}
          </Button>

          <Button 
            asChild
            variant="ghost" 
            className="w-full text-zinc-400 hover:text-white hover:bg-white/5"
          >
            <Link to="/login">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Link>
          </Button>
        </form>
      </Form>
    </AuthLayout>
  )
}
