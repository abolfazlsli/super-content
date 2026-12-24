"use client";

import {
  DownOutlined,
  FilterOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { Button, Input, Select } from "antd";
import { useEffect, useMemo, useState } from "react";
import { useTaxonomy } from "../../services/taxonomy";

interface ContentsFiltersProps {
  base: string;
  setBase: (value: string) => void;
  level: string;
  setLevel: (value: string) => void;
  subject: string;
  setSubject: (value: string) => void;
  contentType: string;
  setContentType: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  query?: string;
  setQuery?: (value: string) => void;
  onReset?: () => void;
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}

type SelectOption = {
  value: string;
  label: string;
};

const sortOptions: SelectOption[] = [
  { value: "", label: "بدون مرتب‌سازی" },
  { value: "newest", label: "جدیدترین ها" },
  { value: "most-viewed", label: "پربازدیدترین ها" },
  { value: "best", label: "محبوب‌ترین ها" },
];

const selectClassName = "w-full";
const mobileSelectClassName = "w-full mobile-filter-select";

export default function ContentsFilters({
  base,
  setBase,
  level,
  setLevel,
  subject,
  setSubject,
  contentType,
  setContentType,
  sort,
  setSort,
  query = "",
  setQuery,
  onReset,
  mobileOpen,
  onMobileOpenChange,
}: ContentsFiltersProps) {
  const taxonomy = useTaxonomy();

  const [searchText, setSearchText] = useState(query);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);

  const isMobileOpen = mobileOpen ?? internalMobileOpen;

  useEffect(() => {
    setSearchText(query);
  }, [query]);

  const baseOptions = useMemo(
    () =>
      taxonomy.grades.map((group) => ({
        value: group.id,
        label: group.name,
      })),
    [taxonomy.grades],
  );

  const levelOptions = useMemo(
    () =>
      (
        taxonomy.grades.find((group) => group.id === base)?.categories ?? []
      ).map((category) => ({
        value: category.id,
        label: category.name,
      })),
    [taxonomy.grades, base],
  );

  const subjectOptions = useMemo(
    () =>
      taxonomy.subjects.map((group) => ({
        label: group.name,
        title: group.name,
        options: [
          { value: group.id, label: `همه ${group.name}` },
          ...group.categories.map((category) => ({
            value: category.id,
            label: category.name,
          })),
        ],
      })),
    [taxonomy.subjects],
  );

  const contentTypeOptions = useMemo(
    () =>
      taxonomy.types.map((category) => ({
        value: category.id,
        label: category.name,
      })),
    [taxonomy.types],
  );

  const searchBox = setQuery ? (
    <Input.Search
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
      onSearch={(value) => setQuery(value.trim())}
      placeholder="جستجو در محتوا..."
      allowClear
      size="medium"
      className="contents-search-field mobile-filter-search"
    />
  ) : null;

  const selectedSort = sort || "";
  const selectedBase = base || undefined;
  const selectedLevel = level || undefined;
  const selectedSubject = subject || undefined;
  const selectedContentType = contentType || undefined;

  const toggleMobileFilters = () => {
    const nextOpen = !isMobileOpen;

    if (onMobileOpenChange) {
      onMobileOpenChange(nextOpen);
    } else {
      setInternalMobileOpen(nextOpen);
    }
  };

  return (
    <aside dir="rtl" className="h-full min-h-0 w-full">
      {/* Desktop filters */}
      <div className="contents-filter-desktop hidden w-full min-h-0 lg:block">
        <div className="contents-filter-desktop-panel flex w-full flex-col overflow-hidden rounded-2xl border border-(--border) bg-white shadow-cu">
          <div className="contents-filter-desktop-body min-h-0 p-5">
            <div className="contents-filter-desktop-heading flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--primary-light) text-(--primary)">
                <FilterOutlined />
              </span>

              <h2 className="min-w-0 flex-1 text-sm font-black text-(--text)">
                فیلترها
              </h2>

              <Button
                type="text"
                onClick={onReset}
                className="contents-filter-reset flex! h-8! shrink-0! flex-row! items-center! justify-center! gap-1.5! rounded-lg! px-2! text-[11px]! font-bold! text-(--muted)! transition-all! hover:bg-(--surface)! hover:text-(--primary)!"
              >
                <span>پاک کردن</span>
                <ReloadOutlined />
              </Button>
            </div>

            <div className="contents-filter-desktop-fields mt-6 space-y-5">
              {searchBox}

              <div>
                <label className="mb-2 block text-xs font-bold text-(--text)">
                  مرتب‌سازی بر اساس
                </label>
                <Select
                  value={selectedSort}
                  onChange={setSort}
                  options={sortOptions}
                  className={selectClassName}
                  size="large"
                />
              </div>

              <div className="h-px bg-(--border)" />

              <div>
                <label className="mb-2 block text-xs font-bold text-(--text)">
                  مقطع تحصیلی
                </label>
                <Select
                  value={selectedBase}
                  onChange={setBase}
                  placeholder="انتخاب مقطع"
                  options={baseOptions}
                  allowClear
                  className={selectClassName}
                  size="large"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-(--text)">
                  پایه تحصیلی
                </label>
                <Select
                  value={selectedLevel}
                  onChange={setLevel}
                  placeholder="انتخاب پایه"
                  options={levelOptions}
                  allowClear
                  disabled={!base}
                  className={selectClassName}
                  size="large"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-(--text)">
                  درس
                </label>
                <Select
                  value={selectedSubject}
                  onChange={setSubject}
                  placeholder="انتخاب درس"
                  options={subjectOptions}
                  allowClear
                  className={selectClassName}
                  size="large"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-(--text)">
                  نوع محتوا
                </label>
                <Select
                  value={selectedContentType}
                  onChange={setContentType}
                  placeholder="انتخاب نوع محتوا"
                  options={contentTypeOptions}
                  allowClear
                  className={selectClassName}
                  size="large"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile filters */}
      <div className="w-full lg:hidden">
        <div className="overflow-hidden rounded-2xl border border-(--border) bg-white shadow-cu">
          {/* Mobile heading */}
          <div className="flex items-center gap-1.5 border-b border-(--border) px-2.5 py-1.5">
            <button
              type="button"
              onClick={toggleMobileFilters}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-contents-filter-fields"
              className="flex min-w-0 flex-1 items-center gap-2.5 text-right"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--primary-light) text-sm text-(--primary)">
                <FilterOutlined />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-black text-(--text)">
                  فیلترها
                </span>
                <span className="mt-0.5 block text-[8px] font-medium text-(--muted)">
                  گزینه‌های موردنظر خودت را انتخاب کن
                </span>
              </span>
            </button>

            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={onReset}
              aria-label="پاک کردن فیلترها"
              className="flex! h-8! w-8! shrink-0! items-center! justify-center! rounded-lg! p-0! text-xs! text-(--muted)! hover:bg-(--surface)! hover:text-(--primary)!"
            />

            <Button
              type="text"
              aria-label={isMobileOpen ? "بستن فیلترها" : "باز کردن فیلترها"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-contents-filter-fields"
              onClick={toggleMobileFilters}
              className="flex! h-8! w-8! shrink-0! items-center! justify-center! rounded-lg! p-0! text-(--muted)! transition-all! duration-300! hover:bg-(--surface)! hover:text-(--primary)!"
              icon={
                <DownOutlined
                  className={`text-[10px]! transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMobileOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              }
            />
          </div>

          {/* Animated fields */}
          <div
            id="mobile-contents-filter-fields"
            className={`grid will-change-[grid-template-rows,opacity,transform] transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMobileOpen
                ? "grid-rows-[1fr] translate-y-0 opacity-100"
                : "pointer-events-none grid-rows-[0fr] -translate-y-3 opacity-0"
            }`}
            aria-hidden={!isMobileOpen}
          >
            <div className="min-h-0 overflow-hidden">
              <div
                dir="rtl"
                className="grid grid-cols-2 gap-2 px-2.5 py-2 sm:gap-3 sm:px-4 sm:py-3"
              >
                {searchBox && (
                  <div className="col-span-2 min-w-0">{searchBox}</div>
                )}

                <div className="col-span-2 min-w-0">
                  <Select
                    value={selectedSort}
                    onChange={setSort}
                    options={sortOptions}
                    className={mobileSelectClassName}
                    size="medium"
                    labelRender={({ label }) => (
                      <span className="whitespace-nowrap">{label}</span>
                    )}
                  />
                </div>

                <div className="min-w-0">
                  <Select
                    value={selectedBase}
                    onChange={setBase}
                    placeholder="مقطع تحصیلی"
                    options={baseOptions}
                    allowClear
                    className={mobileSelectClassName}
                    size="medium"
                  />
                </div>

                <div className="min-w-0">
                  <Select
                    value={selectedLevel}
                    onChange={setLevel}
                    placeholder="پایه تحصیلی"
                    options={levelOptions}
                    allowClear
                    disabled={!base}
                    className={mobileSelectClassName}
                    size="medium"
                  />
                </div>

                <div className="min-w-0">
                  <Select
                    value={selectedSubject}
                    onChange={setSubject}
                    placeholder="درس"
                    options={subjectOptions}
                    allowClear
                    className={mobileSelectClassName}
                    size="medium"
                  />
                </div>

                <div className="min-w-0">
                  <Select
                    value={selectedContentType}
                    onChange={setContentType}
                    placeholder="نوع محتوا"
                    options={contentTypeOptions}
                    allowClear
                    className={mobileSelectClassName}
                    size="medium"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
