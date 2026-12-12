"use client";

import { useId } from "react";
import { Input } from "../input/input";
import { DemoFrame } from "../lib/demo-frame";
import { Label } from "./label";

/** A workspace form: required marker, an optional field, and a disabled one that says why. */
export function LabelDemo() {
  const id = useId();
  return (
    <DemoFrame title="New workspace">
      <form className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-(--pad) py-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-name`} required>
            Workspace name
          </Label>
          <Input id={`${id}-name`} required defaultValue="Northwind Research" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-url`} optional>
            Website
          </Label>
          <Input id={`${id}-url`} type="url" placeholder="https://northwind.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-region`} disabled>
            Data region
          </Label>
          <Input id={`${id}-region`} disabled defaultValue="EU (Frankfurt)" aria-describedby={`${id}-region-note`} />
          <p id={`${id}-region-note`} className="text-ui-sm text-text-muted">
            Set by your organisation. Ask an owner to change it.
          </p>
        </div>
      </form>
    </DemoFrame>
  );
}
