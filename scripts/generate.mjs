
import fs from "node:fs";
import path from "node:path";

const [command, name] = process.argv.slice(2);

const aliases = {
  r: "route",
  c: "component",
  l: "layout",
  h: "hook",
  a: "action",
};

const type = aliases[command] ?? command;

const supported = [
  "route",
  "component",
  "layout",
  "loading",
  "error",
  "not-found",
  "template",
  "api",
  "hook",
  "action",
];

if (!supported.includes(type) || !name) {
  console.log(`
Next.js Generator

Uso:
  pnpm generate <tipo> <ruta>

Tipos disponibles:
  ${supported.join(", ")}

Ejemplos:
  pnpm generate route products
  pnpm generate route "products/[id]"
  pnpm generate component products/product-card
  pnpm generate layout admin
`);
  process.exit(1);
}

// Validar segmentos y evitar rutas fuera del proyecto.
const segments = name.split("/");

const validSegment =
  /^(?:[a-zA-Z0-9_-]+|\([a-zA-Z0-9_-]+\)|\[(?:\.\.\.)?[a-zA-Z0-9_-]+\]|\[\[\.\.\.[a-zA-Z0-9_-]+\]\])$/;

if (!segments.every((segment) => validSegment.test(segment))) {
  console.error("✖ Ruta inválida");
  process.exit(1);
}

// Detectar la estructura del proyecto.
const root = fs.existsSync("src/app") ? "src" : "";
const appDir = path.join(root, "app");

if (!fs.existsSync(appDir)) {
  console.error("✖ No se encontró el directorio app/");
  process.exit(1);
}

// Convertir nombres a PascalCase.
const toPascalCase = (value) =>
  value
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

const rawName = toPascalCase(segments.at(-1)) || "Index";

const className = /^[0-9]/.test(rawName)
  ? `Generated${rawName}`
  : rawName;

const hookName = `use${className}`;

const generators = {
  route: {
    file: path.join(appDir, name, "page.tsx"),
    content: `export default function ${className}Page() {
  return (
    <main>
      <h1>${className}</h1>
    </main>
  );
}
`,
  },

  component: {
    file: path.join(root, "components", ...segments.slice(0, -1), `${className}.tsx`),
    content: `export default function ${className}() {
  return <div>${className}</div>;
}
`,
  },

  layout: {
    file: path.join(appDir, name, "layout.tsx"),
    content: `import type { ReactNode } from "react";

export default function ${className}Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <section>{children}</section>;
}
`,
  },

  loading: {
    file: path.join(appDir, name, "loading.tsx"),
    content: `export default function ${className}Loading() {
  return <p role="status">Cargando...</p>;
}
`,
  },

  error: {
    file: path.join(appDir, name, "error.tsx"),
    content: `"use client";

export default function ${className}Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section role="alert">
      <h2>Ha ocurrido un error</h2>
      <button type="button" onClick={reset}>
        Reintentar
      </button>
    </section>
  );
}
`,
  },

  "not-found": {
    file: path.join(appDir, name, "not-found.tsx"),
    content: `import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>404 - Página no encontrada</h1>
      <Link href="/">Volver al inicio</Link>
    </section>
  );
}
`,
  },

  template: {
    file: path.join(appDir, name, "template.tsx"),
    content: `import type { ReactNode } from "react";

export default function ${className}Template({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <>{children}</>;
}
`,
  },

  api: {
    file: path.join(appDir, "api", name, "route.ts"),
    content: `import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "OK" });
}
`,
  },

  hook: {
    file: path.join(root, "hooks", ...segments.slice(0, -1), `${hookName}.ts`),
    content: `"use client";

import { useState } from "react";

export function ${hookName}() {
  const [value, setValue] = useState("");

  return { value, setValue };
}
`,
  },

  action: {
    file: path.join(root, "actions", `${name}.ts`),
    content: `"use server";

export async function ${className.charAt(0).toLowerCase() + className.slice(1)}Action() {
  // Validar datos y permisos antes de ejecutar operaciones.
}
`,
  },
};

const { file, content } = generators[type];

try {
  fs.mkdirSync(path.dirname(file), { recursive: true });

  fs.writeFileSync(file, content, {
    encoding: "utf8",
    flag: "wx",
  });

  console.log(`\x1b[32m✔ CREATE\x1b[0m ${file}`);
} catch (error) {
  if (error.code === "EEXIST") {
    console.error(`✖ El archivo ya existe: ${file}`);
  } else {
    console.error(`✖ ${error.message}`);
  }

  process.exit(1);
}
