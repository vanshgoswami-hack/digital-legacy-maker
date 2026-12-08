"use client";

import { cn } from "@/lib/utils";
import React from "react";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-none border-4 border-black bg-white shadow-neo p-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b-4 border-black px-5 py-4 bg-neo-tertiary -mx-4 -mt-4 mb-4">
      <div>
        <h3 className="text-lg font-black uppercase tracking-widest text-black">{title}</h3>
        {subtitle ? (
          <p className="mt-0.5 text-sm font-bold text-black/70">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary:
      "bg-neo-primary text-white border-2 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-neo-active transition-all",
    secondary: "bg-neo-secondary text-black border-2 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-neo-active transition-all",
    ghost: "bg-transparent text-black font-bold hover:bg-black/5 hover:text-black",
    danger: "bg-black text-white border-2 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover",
    outline:
      "border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-neo-tertiary",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs font-bold uppercase",
    md: "px-4 py-2 text-sm font-black uppercase",
    lg: "px-6 py-3 text-base font-black uppercase",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-none transition disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-none border-4 border-black bg-white px-4 py-3 text-sm font-bold text-black placeholder:text-black/50 outline-none focus:border-neo-primary focus:ring-0 shadow-neo transition-all",
        className
      )}
      {...props}
    />
  );
}

export function TextArea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-none border-4 border-black bg-white px-4 py-3 text-sm font-bold text-black placeholder:text-black/50 outline-none focus:border-neo-primary focus:ring-0 shadow-neo min-h-[88px] transition-all",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full rounded-none border-4 border-black bg-white px-4 py-3 text-sm font-bold text-black outline-none focus:border-neo-primary shadow-neo transition-all appearance-none cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function Label({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-black uppercase tracking-widest text-black"
    >
      {children}
    </label>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-none px-2 py-1 text-xs font-black uppercase border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Stat({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  accent?: string;
}) {
  return (
    <Card className="p-5 border-4 border-black bg-white hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all">
      <p className="text-sm font-black uppercase tracking-widest text-black">
        {label}
      </p>
      <p className={cn("mt-2 text-4xl font-black text-black", accent)}>
        {value}
      </p>
      {hint ? <p className="mt-2 text-xs font-bold uppercase text-black/60">{hint}</p> : null}
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center border-4 border-black border-dashed bg-neo-tertiary px-6 py-12 text-center shadow-neo">
      <p className="text-xl font-black uppercase text-black">{title}</p>
      <p className="mt-2 max-w-sm text-sm font-bold text-black/80">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function ProgressRing({
  value,
  size = 120,
  stroke = 10,
}: {
  value: number;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  const color =
    value >= 70 ? "#10b981" : value >= 40 ? "#f59e0b" : "#ef4444";
  return (
    <svg width={size} height={size} className="-rotate-90 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(0,0,0,0.15)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="butt"
        strokeDasharray={c}
        strokeDashoffset={offset}
        className="transition-all duration-700"
      />
    </svg>
  );
}
