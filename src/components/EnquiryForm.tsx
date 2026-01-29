"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema, TEnquiryData } from "./Enquiry/schema/EnquirySchema";
import { countries } from "@/lib/countries";
import { useAppDispatch } from "@/store/store";
import { enquiryData } from "@/store/slice/EnquirySlice";
import { toast } from "react-toastify";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

interface EnquiryFormProps {
  title: string;
  onClose: () => void;
}

const EnquiryForm: React.FC<EnquiryFormProps> = ({ title, onClose }) => {
  const [formKey, setFormKey] = useState(0);
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();

  const form = useForm<TEnquiryData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      quantity: "",
      country: countries[0],
      address: "",
      requirement_details: "",
    },
  });

  const onSubmit = async (data: TEnquiryData) => {
    try {
      const payloadWithTitle = {
        ...data,
        product_name: title,
      };
      await dispatch(enquiryData(payloadWithTitle)).unwrap();
      toast.success("Requested Enquiry sent successfully");

      form.reset({
        name: "",
        email: "",
        phone: "",
        country: countries[0],
        quantity: "",
        address: "",
        requirement_details: "",
      });
      setFormKey((prev) => prev + 1);
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogTrigger asChild />
      <DialogContent className="w-full max-w-[95vw] sm:max-w-[900px] max-h-[95vh] overflow-hidden p-0  rounded-xl">
        <ScrollArea className="w-full h-full max-h-[90vh] p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-center text-[#214842] mt-2">
              <span className="font-bold">Looking for "{title}"?</span>
            </DialogTitle>
          </DialogHeader>

          <hr className="my-5" />

          <Form {...form} key={formKey}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6 flex flex-col"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" {...field} />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@example.com"
                          {...field}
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
                      <FormLabel>Mobile No</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Mobile No" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantity</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Estimated Quantity"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger className="w-full">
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
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Your address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="requirement_details"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requirement Details</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us more..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-center  gap-4 pt-4">
                <DialogClose asChild />
                <Button
                  type="submit"
                  className="bg-[#efc368] text-white px-6 py-2 rounded-xl text-[#214842] hover:bg-[#efc368] transition"
                >
                  Send Enquiry
                </Button>
              </div>
            </form>
          </Form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default EnquiryForm;
