'use client';
import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import { Api } from "@/lib/axios";
import { getPrivacyPolicyData } from "@/store/slice/PrivacyPolicySlice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { useEffect } from "react";

export default function PrivacyPolicy() {
    const dispatch = useAppDispatch();
    const { data, isLoading } = useAppSelector(({ privacypolicy }) => privacypolicy);

    useEffect(() => { dispatch(getPrivacyPolicyData()); }, [dispatch])

    const content = data?.[0]?.content || "No Data Found";

    return (
        <>
            <Header heading={"Privacy Policy"} title={""} />
            <Breadcrumb />
            <div className="container mx-auto p-4">
                {isLoading && <p>Loading...</p>}
                <div
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>

        </>

    )
} 