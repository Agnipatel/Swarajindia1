"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem, FormControl } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import RichTextEditor from "@/components/RichTextEditor";
import { useEffect, useState } from "react";
import { termsSchema, TTerms } from "@/components/Terms/schema/TermSchema";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { getTermsData, termsData } from "@/store/slice/TermSlice";
import { toast } from "react-toastify";
import { Api } from "@/lib/axios";
import { Pencil } from "lucide-react";

export default function TermsAndCondition() {
  const [isEditable, setIsEditable] = useState(false);
  const [hasData, setHasData] = useState(false);
  const { data, isLoading } = useAppSelector(({ terms }) => terms);
  const dispatch = useAppDispatch();

  const form = useForm<TTerms>({
    resolver: zodResolver(termsSchema),
    defaultValues: {
      content: "",
    },
  });

  useEffect(() => {
    dispatch(getTermsData());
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

  const onSubmit = async (data: TTerms) => {
    try {
      await dispatch(termsData(data)).unwrap();
      toast.success(
        hasData ? "Updated successfully" : "Submitted successfully"
      );
      setIsEditable(false);
      setHasData(true);
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 w-full mt-12">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Terms & Conditions</h1>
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
