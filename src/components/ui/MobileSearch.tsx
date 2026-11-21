"use client";

import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { contentsHref } from "../../services/taxonomy";

export default function MobileSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    const value = query.trim();
    if (value) router.push(contentsHref({ q: value }));
  };

  return (
    <div className="mobileSearch">
      <Input
        prefix={<SearchOutlined />}
        aria-label="جستجو در محتوا"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onPressEnter={handleSearch}
        placeholder="Ø¬Ø³ØªØ¬Ùˆ Ø¯Ø± Ù…Ø­ØªÙˆØ§..."
      />
    </div>
  );
}
