import type { Metadata } from "next";
import Playground from "./Playground";

export const metadata: Metadata = {
  title: "Playground · Ahmed Naik",
  description: "Illustration, photography, 3D and small web experiments by Ahmed Naik.",
};

export default function Page() {
  return <Playground />;
}
