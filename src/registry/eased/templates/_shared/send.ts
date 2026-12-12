"use client";

import { useRef, useState } from "react";
import { useToast } from "../../toast/toast";

/** Where a form's values go. Throw (or reject) to keep the form and report `failed` in a toast. */
export type SubmitHandler<V> = (values: V) => void | Promise<void>;

/** The demo send: nothing leaves the page, it just takes as long as a real request. */
export const demoSubmit = () => new Promise<void>((resolve) => window.setTimeout(resolve, 900));

/** The email pattern every template checks with: something@something.tld, no spaces. */
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The send of a form that is already valid: "pending" while `onSubmit` runs (a second submit is
 * ignored), then "sent", or back to "idle" with an error toast when it throws. Needs a Toaster
 * above it; `BaseProvider` mounts one.
 */
export function useSend<V>(onSubmit: SubmitHandler<V> = demoSubmit, failed: string) {
  const toast = useToast();
  const [state, setState] = useState<"idle" | "pending" | "sent">("idle");
  // A ref, not the state: two submits in one frame both read the same stale state.
  const busy = useRef(false);

  const send = async (values: V) => {
    if (busy.current) return;
    busy.current = true;
    setState("pending");
    try {
      await onSubmit(values);
      setState("sent");
    } catch {
      setState("idle");
      toast.error(failed);
    } finally {
      busy.current = false;
    }
  };

  return { state, send, reset: () => setState("idle") };
}
