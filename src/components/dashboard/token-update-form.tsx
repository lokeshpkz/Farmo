"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";

import { tokenUpdateSchema, type TokenUpdateFormData } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

export function TokenUpdateForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<TokenUpdateFormData>({
    resolver: zodResolver(tokenUpdateSchema),
    defaultValues: {
      cookie: "",
      xsrfToken: "",
    },
  });

  async function onSubmit(data: TokenUpdateFormData) {
    setIsLoading(true);
    try {
      const response = await fetch('/api/user/update-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({
          title: "Tokens Updated",
          description: "Your new cookie and XSRF token have been saved.",
        });
        form.reset();
      } else {
        const errorData = await response.json();
        toast({
          title: "Update Failed",
          description: errorData.error || "Could not update tokens. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "An Error Occurred",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update API Tokens</CardTitle>
        <CardDescription>Enter your new cookie and XSRF token to keep the farm running.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="cookie"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cookie</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter your full cookie value" {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="xsrfToken"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>XSRF Token</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter your XSRF token" {...field} rows={2} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Tokens
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
