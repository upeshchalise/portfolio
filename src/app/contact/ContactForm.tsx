"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AtSign, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactMessage, type ContactFormState } from "./actions";

const initialState: ContactFormState = { status: "idle", message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending} className="bg-white text-black hover:bg-slate-100 disabled:opacity-60">
      {pending ? "Sending..." : "Send message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContactMessage, initialState);

  return (
    <form action={action} className="flex flex-col gap-5 md:max-w-screen-md">
      <div className="flex flex-wrap justify-center gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="name" className="flex items-center gap-1 text-muted-foreground">
            <AtSign size={16} /> Name
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
            placeholder="Your name here..."
            className="border-[#24262B] bg-[#24262B] focus:border-white"
          />
          {state.fieldErrors?.name && <p id="name-error" className="text-sm text-red-400">{state.fieldErrors.name}</p>}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="email" className="flex items-center gap-1 text-muted-foreground">
            <Mail size={16} /> Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
            placeholder="Your email here..."
            className="border-[#24262B] bg-[#24262B] focus:border-white"
          />
          {state.fieldErrors?.email && <p id="email-error" className="text-sm text-red-400">{state.fieldErrors.email}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="flex items-center gap-1 text-muted-foreground">
          <MessageSquare size={16} /> Message
        </label>
        <Textarea
          id="message"
          name="message"
          minLength={10}
          maxLength={5000}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          placeholder="Your message here..."
          rows={5}
          className="border-[#24262B] bg-[#24262B] focus:border-white"
        />
        {state.fieldErrors?.message && <p id="message-error" className="text-sm text-red-400">{state.fieldErrors.message}</p>}
      </div>
      {state.message && (
        <p role="status" aria-live="polite" className={state.status === "success" ? "text-green-400" : "text-red-400"}>
          {state.message}
        </p>
      )}
      <SubmitButton />
    </form>
  );
}
