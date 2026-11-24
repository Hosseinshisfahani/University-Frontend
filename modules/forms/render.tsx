"use client";

import type { FormEvent } from "react";

type Field = {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
};

export function FormFields({
  fields,
  answers,
  onChange,
}: {
  fields: Field[];
  answers: Record<string, unknown>;
  onChange: (id: string, value: unknown) => void;
}) {
  return (
    <>
      {fields.map((field) => (
        <div key={field.id} className="space-y-2 rounded-xl border border-foreground/10 p-4">
          <label className="block text-sm font-medium">
            {field.label}
            {field.required ? <span className="text-red-600"> *</span> : null}
          </label>
          {field.type === "textarea" ? (
            <textarea
              className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2"
              value={String(answers[field.id] ?? "")}
              onChange={(event) => onChange(field.id, event.target.value)}
            />
          ) : field.options?.length ? (
            <select
              className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2"
              value={String(answers[field.id] ?? "")}
              onChange={(event) => onChange(field.id, event.target.value)}
            >
              <option value="">انتخاب کنید</option>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2"
              value={String(answers[field.id] ?? "")}
              onChange={(event) => onChange(field.id, event.target.value)}
            />
          )}
        </div>
      ))}
    </>
  );
}

export function validateRequired(fields: Field[], answers: Record<string, unknown>): string | null {
  for (const field of fields) {
    if (!field.required) continue;
    const value = answers[field.id];
    if (value === undefined || value === "" || (Array.isArray(value) && !value.length)) {
      return `فیلد «${field.label}» الزامی است.`;
    }
  }
  return null;
}

export function stop(event: FormEvent) {
  event.preventDefault();
}
