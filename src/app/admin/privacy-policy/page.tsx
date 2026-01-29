"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import RichTextEditor from "@/components/RichTextEditor";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { toast } from "react-toastify";
import {
  privacyPolicySchema,
  TPrivacyPolicy,
} from "@/components/PrivacyPolicy/schema/PrivacyPolicySchema";
import {
  getPrivacyPolicyData,
  privacyPolicyData,
} from "@/store/slice/PrivacyPolicySlice";
import { Pencil } from "lucide-react";

export default function PrivacyPolicy() {
  const [error, setError] = useState("");
  const [isEditable, setIsEditable] = useState(false);
  const [hasData, setHasData] = useState(false);
  const { data, isLoading } = useAppSelector(
    ({ privacypolicy }) => privacypolicy
  );
  const dispatch = useAppDispatch();

  const form = useForm<TPrivacyPolicy>({
    resolver: zodResolver(privacyPolicySchema),
    defaultValues: {
      content: "",
    },
  });

  useEffect(() => {
    dispatch(getPrivacyPolicyData());
  }, [dispatch]);

  useEffect(() => {
    if (!isLoading && data && data.length > 0) {
      const content = data[0]?.content;

      if (content) {
        setHasData(true);
        form.reset({ content });
        setIsEditable(false);
      } else {
        setIsEditable(true);
      }
    } else if (!isLoading && (!data || data.length === 0)) {
      setIsEditable(true);
    }
  }, [data, isLoading, form]);

  const onSubmit = async (data: TPrivacyPolicy) => {
    try {
      await dispatch(privacyPolicyData(data)).unwrap();
      toast.success(
        hasData ? "Updated successfully" : "Submitted successfully"
      );
      setIsEditable(false);
      setHasData(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 w-full mt-12">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
        {hasData && !isEditable && (
          <Pencil
            className="cursor-pointer"
            onClick={() => setIsEditable(true)}
          />
        )}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RichTextEditor
                    content={field.value}
                    onChange={field.onChange}
                    editable={isEditable}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          {isEditable && (
            <Button type="submit">{hasData ? "Update" : "Submit"}</Button>
          )}
        </form>
      </Form>
    </div>
  );
}
