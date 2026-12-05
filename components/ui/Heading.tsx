import React from "react";

export default function Heading({ children }: { children: React.ReactNode }) {
  return <h1 className="text-2xl my-10 font-extrabold">{children}</h1>;
}
