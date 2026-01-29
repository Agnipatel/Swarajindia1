// components/ContactForm.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { countries } from "@/lib/countries";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useRef, useState } from "react";
import { Api } from "@/lib/axios";
import { RotateCw, ShieldPlus } from "lucide-react";
import { toast } from "react-toastify";
import { contactSchema, TContactData } from "./Contact/schema/ContactSchema";
import { useAppDispatch } from "@/store/store";
import { contactData } from "@/store/slice/ContactSlice";

export default function ContactForm() {
  const [error, setError] = useState("");
  const [formKey, setFormKey] = useState(0);
  const dispatch = useAppDispatch();

  const form = useForm<TContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      country: countries[0],
      message: "",
    },
  });

  const [typedCaptcha, setTypedCaptcha] = useState<string>("");
  const captchaRef = useRef<HTMLCanvasElement>(null);
  const captchaTextRef = useRef<string>("");

  // Generate random captcha string
  const generateRandomString = (length = 6) => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ123456789abcdefghijklmnopqrstuvwxyz"; // Avoid confusing chars like 0, O, l, I
    return Array.from(
      { length },
      () => chars[Math.floor(Math.random() * chars.length)]
    ).join("");
  };

  // Draw captcha on canvas
  const generateCaptcha = () => {
    const text = generateRandomString();
    captchaTextRef.current = text;

    const canvas = captchaRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear previous captcha
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "#f4f4f4";
    ctx.fillRect(0, 0, width, height);

    // Draw each character separately with random rotation
    ctx.font = "bold 28px Arial";
    for (let i = 0; i < text.length; i++) {
      ctx.save(); // Save the current state

      ctx.fillStyle = "#333";

      // Set random position & rotation
      const x = 15 + i * 20;
      const y = 30 + Math.random() * 8; // Random height offset for wavy effect
      const angle = (Math.random() - 0.5) * 0.5; // Random rotation (-0.5 to 0.5 radians)

      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(text[i], 0, 0);
      ctx.restore(); // Restore the original state
    }

    // Add random noise lines
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${
        Math.random() * 255
      }, 0.5)`;
      ctx.lineWidth = Math.random() * 2;
      ctx.stroke();
    }

    // Add random circles for extra noise
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 3,
        0,
        2 * Math.PI
      );
      ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${
        Math.random() * 255
      }, 0.6)`;
      ctx.fill();
    }
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // Verify user input against captcha
  const verifyCaptcha = () => {
    return typedCaptcha === captchaTextRef.current;
  };

  const onSubmit = async (data: TContactData) => {
    if (!verifyCaptcha()) {
      toast.error("Invalid Captcha");
      setTypedCaptcha("");
      const input = document.getElementById("captchaText") as HTMLInputElement;
      input.value = "";
      generateCaptcha(); // Reset captcha on failure
      return;
    }
    setError("");
    try {
      //const response = await Api.post("contact/create", data);
      await dispatch(contactData(data)).unwrap();
      toast.success("Message sent successfully");
      form.reset({
        name: "",
        email: "",
        phone: "",
        country: countries[0],
        message: "",
      });
      setFormKey((prev) => prev + 1);
      generateCaptcha();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="pr-8">
      <Form {...form} key={formKey}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6  container  mx-auto dark:bg-gray-900"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                Your Name
                <FormControl>
                  <Input
                    placeholder="Your name"
                    {...field}
                    className="input-box"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                Contact No
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="Contact Number"
                    {...field}
                    className="input-box"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                Email
                <FormControl>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    {...field}
                    className="input-box"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                Country
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <SelectTrigger className="w-full input-box">
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                Message
                <FormControl>
                  <Textarea
                    rows={10}
                    placeholder="Type your message"
                    {...field}
                    className="input-box"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* CAPTCHA Field */}
          <FormItem className="space-y-0 mt-3">
            {/* <FormLabel className="text-sm font-semibold"> */}
            Enter CAPTCHA
            {/* </FormLabel> */}
            <div className="relative">
              {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-900">
              <ShieldPlus className="w-5 h-5" />
            </span> */}
              <Input
                type="text"
                id="captchaText"
                onChange={(e) => setTypedCaptcha(e.target.value)}
                placeholder="Enter CAPTCHA"
                className="input-box"
              />
            </div>
          </FormItem>

          {/* CAPTCHA Image and Refresh */}
          <div className="flex items-center gap-x-3">
            <canvas
              ref={captchaRef}
              width="150"
              height="40"
              className="border rounded"
            />
            <RotateCw
              className="w-5 h-5 text-[#214842] cursor-pointer"
              onClick={generateCaptcha}
            />
          </div>

          <Button type="submit" className="  btnenquiryp">
            Send Message
          </Button>
        </form>
      </Form>
    </div>
  );
}
