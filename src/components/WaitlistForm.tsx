"use client";

import { FormEvent, useRef, useState } from "react";

export function WaitlistForm() {
  const [value, setValue] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!value.trim()) {
      setIsInvalid(true);
      inputRef.current?.focus();
      return;
    }
    setIsInvalid(false);
    setValue("");
    setIsSubmitted(true);
  }

  return (
    <>
      <form
        id="editorial-waitlist-form"
        className="flex flex-col gap-gutter-md"
        noValidate
        onSubmit={handleSubmit}
      >
        <label
          data-component-id="input-field-icon"
          data-component-type="input-field"
          data-component-variant="with-icon"
          className="flex flex-col gap-gutter-sm w-full"
        >
          <span
            data-design-text-token="label-lg"
            className="font-label text-label-lg text-light-on-surface"
          >
            Email or WhatsApp number
          </span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-4 pointer-events-none"
            >
              mail
            </span>
            <input
              ref={inputRef}
              id="editorial-waitlist-input"
              type="text"
              required
              value={value}
              aria-invalid={isInvalid ? "true" : undefined}
              onChange={(e) => {
                setValue(e.target.value);
                if (isInvalid && e.target.value.trim()) {
                  setIsInvalid(false);
                }
              }}
              placeholder="you@domain.com or +91 98..."
              className="w-full pl-12 pr-gutter-md py-gutter-md bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded-sm font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change ease-state-change"
            />
          </div>
        </label>

        <button
          data-component-id="button-primary"
          data-component-type="button"
          data-component-variant="primary"
          type="submit"
          className="w-full inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
        >
          <span data-design-text-token="label-lg">Notify Me at Launch</span>
        </button>
      </form>

      <p
        id="editorial-waitlist-success"
        role="status"
        className={`${isSubmitted ? "block" : "hidden"} font-body text-body-md text-light-primary`}
      >
        You are on the NextGen Salon opening guest list. We will reach out as
        soon as appointments open.
      </p>
    </>
  );
}
