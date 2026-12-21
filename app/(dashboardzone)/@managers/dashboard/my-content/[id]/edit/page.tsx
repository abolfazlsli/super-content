"use client";

import { Button, Card, Empty, Input, InputNumber, Select, Tag, message } from "antd";
import { ArrowRight, Save } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { ContentItem } from "../../../../../../../src/services/contents";
import {
  getMockContentEdits,
  getMockContentSource,
  saveMockContentEdit,
  saveMockContentSource,
} from "../../../../../../../src/services/mock-content-edits";

type EditForm = Pick<
  ContentItem,
  "title" | "description" | "type" | "subject" | "base" | "entryType" | "price" | "details"
>;

const copy = {
  free: "\u0631\u0627\u06cc\u06af\u0627\u0646",
  freeUsers: "\u0631\u0627\u06cc\u06af\u0627\u0646 \u0628\u0631\u0627\u06cc \u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
  paid: "\u067e\u0648\u0644\u06cc",
  notFound: "\u0645\u062d\u062a\u0648\u0627\u06cc \u0642\u0627\u0628\u0644 \u0648\u06cc\u0631\u0627\u06cc\u0634 \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f",
  editEyebrow: "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u0645\u062d\u062a\u0648\u0627\u06cc \u0645\u0646",
  back: "\u0628\u0627\u0632\u06af\u0634\u062a \u0628\u0647 \u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0645\u0646",
  title: "\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u062a\u0648\u0627",
  description: "\u062a\u0648\u0636\u06cc\u062d\u0627\u062a",
  type: "\u0646\u0648\u0639 \u0645\u062d\u062a\u0648\u0627",
  base: "\u0645\u0642\u0637\u0639 / \u067e\u0627\u06cc\u0647",
  subject: "\u062f\u0631\u0633 / \u0645\u0648\u0636\u0648\u0639",
  access: "\u0646\u0648\u0639 \u062f\u0633\u062a\u0631\u0633\u06cc",
  price: "\u0642\u06cc\u0645\u062a",
  savedFields: "\u0641\u06cc\u0644\u062f\u0647\u0627\u06cc \u062b\u0628\u062a\u200c\u0634\u062f\u0647 \u0645\u062d\u062a\u0648\u0627",
  field: "\u0641\u06cc\u0644\u062f",
  save: "\u0630\u062e\u06cc\u0631\u0647 \u062a\u063a\u06cc\u06cc\u0631\u0627\u062a",
  savedMessage: "\u062a\u063a\u06cc\u06cc\u0631\u0627\u062a \u0645\u062d\u062a\u0648\u0627 \u0628\u0647\u200c\u0635\u0648\u0631\u062a \u0645\u0648\u0642\u062a \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f",
} as const;

const entryTypeOptions = [
  { value: "free", label: copy.free },
  { value: "free_users", label: copy.freeUsers },
  { value: "paid", label: copy.paid },
];

export default function EditMyContentPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [source, setSource] = useState<ContentItem | null>(null);
  const [form, setForm] = useState<EditForm | null>(null);

  useEffect(() => {
    const storedSource = getMockContentSource(id);
    const storedEdit = getMockContentEdits()[id];

    if (!storedSource) return;

    const next = { ...storedSource, ...(storedEdit ?? {}) } as ContentItem;
    setSource(next);
    setForm({
      title: next.title,
      description: next.description,
      type: next.type,
      subject: next.subject,
      base: next.base,
      entryType: next.entryType,
      price: next.price,
      details: next.details.map((detail) => ({ ...detail })),
    });
  }, [id]);

  if (!source || !form) {
    return (
      <section dir="rtl" className="flex min-h-full w-full items-center justify-center rounded-3xl bg-white p-5">
        <Empty description={copy.notFound} className="dashboard-empty-state" />
      </section>
    );
  }

  const setField = <K extends keyof EditForm>(key: K, value: EditForm[K]) => {
    setForm((current) => (current ? { ...current, [key]: value } : current));
  };

  const updateDetail = (index: number, value: string) => {
    setForm((current) => {
      if (!current) return current;
      const details = current.details.map((detail, detailIndex) =>
        detailIndex === index ? { ...detail, value } : detail,
      );
      return { ...current, details };
    });
  };

  const handleSave = () => {
    const next: Partial<ContentItem> = {
      ...form,
      price: form.entryType === "paid" ? form.price : 0,
    };

    saveMockContentEdit(id, next);
    saveMockContentSource({ ...source, ...next });
    message.success(copy.savedMessage);
    router.push("/dashboard/my-content");
  };

  return (
    <section dir="rtl" className="min-h-full w-full rounded-3xl bg-white p-4 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-2 text-xs font-bold text-(--primary)">{copy.editEyebrow}</p>
          <h1 className="text-xl font-black text-slate-900 sm:text-2xl">{source.title}</h1>
        </div>
        <Button type="text" icon={<ArrowRight size={17} />} onClick={() => router.push("/dashboard/my-content")}>
          {copy.back}
        </Button>
      </div>

      <Card className="rounded-3xl! border-slate-200! shadow-sm!" styles={{ body: { padding: 0 } }}>
        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
          <label className="sm:col-span-2">
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.title}</span>
            <Input value={form.title} onChange={(event) => setField("title", event.target.value)} size="large" />
          </label>

          <label className="sm:col-span-2">
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.description}</span>
            <Input.TextArea value={form.description} onChange={(event) => setField("description", event.target.value)} rows={4} />
          </label>

          <label>
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.type}</span>
            <Input value={form.type} onChange={(event) => setField("type", event.target.value)} size="large" />
          </label>

          <label>
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.base}</span>
            <Input value={form.base} onChange={(event) => setField("base", event.target.value)} size="large" />
          </label>

          <label>
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.subject}</span>
            <Input value={form.subject} onChange={(event) => setField("subject", event.target.value)} size="large" />
          </label>

          <label>
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.access}</span>
            <Select className="h-10! w-full" value={form.entryType} options={entryTypeOptions} onChange={(value) => setField("entryType", value)} />
          </label>

          <label>
            <span className="mb-2 block text-xs font-bold text-slate-600">{copy.price}</span>
            <InputNumber className="h-10! w-full" min={0} disabled={form.entryType !== "paid"} value={form.price} onChange={(value) => setField("price", Number(value ?? 0))} />
          </label>
        </div>

        {!!form.details.length && (
          <div className="border-t border-slate-100 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-black text-slate-800">{copy.savedFields}</h2>
              <Tag color="blue">{form.details.length} {copy.field}</Tag>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {form.details.map((detail, index) => (
                <label key={`${detail.label}-${index}`}>
                  <span className="mb-2 block text-xs font-bold text-slate-500">{detail.label}</span>
                  <Input value={detail.value} onChange={(event) => updateDetail(index, event.target.value)} />
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end border-t border-slate-100 p-4 sm:p-6">
          <Button type="primary" size="large" icon={<Save size={17} />} onClick={handleSave}>
            {copy.save}
          </Button>
        </div>
      </Card>
    </section>
  );
}
