import type { Metadata } from "next";
import { GuestApp } from "@/components/guest/GuestApp";

export const metadata: Metadata = {
  title: "Guest Demo",
};

export default function GuestPage() {
  return <GuestApp />;
}
