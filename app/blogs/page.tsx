import type { Metadata } from "next";
import BlogSection from "@/components/BlogSection";

export const metadata: Metadata = {
  title: "Videos & Blogs | Shree Dhandai Mata Mobile",
  description:
    "Watch our latest repair videos, new arrivals and updates from Shree Dhandai Mata Mobile, Ahmedabad.",
};

export default function BlogsPage() {
  return <BlogSection heading="Our Videos & Blogs" />;
}