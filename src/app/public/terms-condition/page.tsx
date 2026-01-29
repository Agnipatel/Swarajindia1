'use client';
import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import { Api } from "@/lib/axios";
import { getTermsData } from "@/store/slice/TermSlice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { useEffect, useState } from "react";

export default function TermsAndCondition() {
     const dispatch = useAppDispatch();
        const { data, isLoading } = useAppSelector(({ terms }) => terms);
    
        useEffect(() => { dispatch(getTermsData()); }, [dispatch])
    
        const content = data?.[0]?.content || "No Data Found";

    return (
        <>
            <Header heading={"Terms & Condition"} title={""} />
            <Breadcrumb />
            <div className="container mx-auto">
                <div className="p-4">
                    <div
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: content || "" }}
                    />
                </div>
            </div>

        </>

    )
} 