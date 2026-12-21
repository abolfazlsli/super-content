"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Popover } from "antd";
import {
  AtSign,
  BadgeInfo,
  Check,
  Edit3,
  Phone,
  ShieldCheck,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { userStor } from "../../../../src/store/user-store/userStore";
import type { UserInfo } from "../../../../src/store/user-store/type";
import { checkUserInfo } from "../../../../src/utils/regs";
import { RoleRequestInfo } from "../widgets/role-request";

const roleLabels: Record<UserInfo["role"], string> = {
  admin: "مدیر",
  managers: "معلم",
  students: "دانش‌آموز",
};

type ProfileDetailProps = {
  icon: LucideIcon;
  label: string;
  value?: string;
  info?: ReactNode;
  editable?: boolean;
};

function ProfileDetail({
  icon: Icon,
  label,
  value,
  info,
  editable = false,
}: ProfileDetailProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? "");
  const [savedValue, setSavedValue] = useState(value ?? "");

  useEffect(() => {
    const nextValue = value ?? "";
    setDraft(nextValue);
    setSavedValue(nextValue);
  }, [value]);

  const cancelEditing = () => {
    setDraft(savedValue);
    setEditing(false);
  };

  const saveEditing = () => {
    const nextValue = draft.trim();
    setDraft(nextValue);
    setSavedValue(nextValue);
    setEditing(false);
  };

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-(--primary) shadow-sm ring-1 ring-slate-100">
          <Icon size={20} strokeWidth={1.8} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-xs text-slate-500">{label}</p>
          {!editing && (
            <p
              className="mt-1 truncate text-sm font-semibold text-slate-800 sm:text-base"
              title={savedValue}
            >
              {savedValue.trim() || "ثبت نشده"}
            </p>
          )}
        </div>

        {!editing && (
          <div className="flex shrink-0 items-center gap-1">
            {info && (
              <Popover
                content={<div className="max-w-72">{info}</div>}
                trigger="click"
                placement="bottomLeft"
              >
                <button
                  type="button"
                  aria-label={`اطلاعات ${label}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition hover:bg-white hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-(--primary)"
                >
                  <BadgeInfo size={18} />
                </button>
              </Popover>
            )}

            <button
              type="button"
              disabled={!editable}
              aria-label={
                editable
                  ? `ویرایش ${label}`
                  : `ویرایش ${label} غیرفعال است`
              }
              onClick={() => editable && setEditing(true)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-(--primary) ${
                editable
                  ? "cursor-pointer text-slate-400 hover:bg-white hover:text-(--primary)"
                  : "cursor-not-allowed text-slate-300"
              }`}
            >
              <Edit3 size={17} />
            </button>
          </div>
        )}
      </div>

      {editing && (
        <div className="mt-3 flex min-w-0 items-center gap-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label={`ویرایش ${label}`}
            autoFocus
            className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-(--primary) focus:ring-2 focus:ring-(--primary)/15"
          />
          <button
            type="button"
            onClick={cancelEditing}
            aria-label="لغو ویرایش"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white text-slate-500 ring-1 ring-slate-200 transition hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-(--primary)"
          >
            <X size={17} />
          </button>
          <button
            type="button"
            onClick={saveEditing}
            aria-label="تایید ویرایش"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-(--primary) text-white shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-(--primary)"
          >
            <Check size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function DashboardProfilePage({
  role,
}: {
  role: UserInfo["role"];
}) {
  const { userInfo } = userStor();

  useEffect(() => {
    void checkUserInfo();
  }, []);

  const displayName = userInfo?.name?.trim() || "کاربر";
  const roleInfo =
    role === "students" ? (
      <RoleRequestInfo />
    ) : role === "managers" ? (
      <p className="text-sm leading-6 text-slate-600">
        نقش‌ها در دو دسته معلم و دانش‌آموز تعریف شده‌اند.
      </p>
    ) : undefined;

  return (
    <section
      dir="rtl"
      className="min-h-full w-full rounded-3xl bg-white p-2 sm:px-5 sm:pb-5 lg:px-6 lg:pt-0 lg:pb-6"
    >
      <header className="relative overflow-hidden rounded-3xl bg-linear-to-l from-[#e7f4ff] via-[#f2f8ff] to-[#f8f6ff] p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-20 h-52 w-52 rounded-full border border-white/70"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-(--primary) shadow-sm ring-1 ring-white/80 sm:h-20 sm:w-20 sm:text-3xl">
              {displayName.charAt(0)}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-500">
                حساب کاربری
              </span>
              <h1 className="mt-1 truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {displayName}
              </h1>
              <p className="mt-1 truncate text-sm text-slate-500" dir="auto">
                {userInfo?.username ? `@${userInfo.username}` : "پروفایل من"}
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-white">
            <ShieldCheck size={15} className="text-(--primary)" />
            {roleLabels[role]}
          </span>
        </div>
      </header>

      <div className="mt-7 space-y-7">
        <section aria-labelledby="personal-info-title">
          <div className="mb-3 flex items-center gap-2 px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-(--primary)" />
            <h2 id="personal-info-title" className="text-base font-bold text-slate-800">
              اطلاعات فردی
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <ProfileDetail icon={UserRound} label="نام" value={userInfo?.name} editable />
            <ProfileDetail icon={Phone} label="شماره تلفن" value={userInfo?.phone} editable />
          </div>
        </section>

        <section aria-labelledby="account-info-title">
          <div className="mb-3 flex items-center gap-2 px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-(--primary)" />
            <h2 id="account-info-title" className="text-base font-bold text-slate-800">
              اطلاعات حساب
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <ProfileDetail icon={AtSign} label="نام کاربری" value={userInfo?.username} editable />
            <ProfileDetail icon={ShieldCheck} label="نقش" value={roleLabels[role]} info={roleInfo} />
          </div>
        </section>
      </div>
    </section>
  );
}
