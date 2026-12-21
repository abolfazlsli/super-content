"use client";

import DynamicForm from "../../../../components/layouts/daynamic-form/daynamic-form";
import { getInstanceFilds } from "../../../../../../src/services/fields";
import { Skeleton } from "antd";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
    const { instance_id } = useParams<{ instance_id: string }>();

    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let ignore = false;

        const handleGetData = async () => {
            if (!instance_id) return;

            try {
                setLoading(true);

                const response = await getInstanceFilds(instance_id);

                if (!response.sucsess) {
                    if (!ignore) setError(true);
                    return;
                }

                if (!ignore) setData(response.data.data.result);
            } catch (error) {
                if (!ignore) {
                    console.error(error);
                    setError(true);
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        void handleGetData();

        return () => {
            ignore = true;
        };
    }, [instance_id]);

    if (loading) {
        return (
            <section dir="rtl" className="min-h-full w-full rounded-3xl bg-white p-5">
                <Skeleton active paragraph={{ rows: 8 }} />
            </section>
        );
    }

    if (error || !data) {
        return (
            <section dir="rtl" className="flex min-h-full w-full items-center justify-center rounded-3xl bg-white p-5 text-sm text-slate-500">
                مشکلی در دریافت اطلاعات پیش آمد
            </section>
        );
    }

    return (
        <div dir="rtl" className="min-h-full w-full min-w-0">
            <DynamicForm instance={data.instance} fields={data.filds} />
        </div>
    );
}
