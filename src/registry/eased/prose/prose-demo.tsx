"use client";

import { useState } from "react";
import { DemoFrame } from "../lib/demo-frame";
import { Segmented } from "../segmented/segmented";
import { Prose, type ProseDensity } from "./prose";

/** One release note, read as a chat reply or as a document. */
export function ProseDemo() {
  const [density, setDensity] = useState<ProseDensity>("chat");
  return (
    <DemoFrame
      title="Release notes"
      actions={
        <Segmented<ProseDensity>
          aria-label="Density"
          value={density}
          onValueChange={setDensity}
          options={[
            { value: "chat", label: "Chat" },
            { value: "document", label: "Document" },
          ]}
        />
      }
    >
      <div className="min-h-0 flex-1 overflow-y-auto px-(--pad) py-4">
        <Prose density={density} as="article">
          <h2>Webhooks v2</h2>
          <p>
            Deliveries now retry with <strong>exponential backoff</strong> for up to 72 hours, and every attempt is
            signed. Read the <a href="#signing">signing guide</a> before you upgrade.
          </p>
          <h3>What changed</h3>
          <ul>
            <li>
              Payloads carry an <code>idempotency_key</code>, so a retried event is safe to process twice.
            </li>
            <li>
              Failed endpoints pause after 20 straight errors instead of 5.
              <ul>
                <li>Paused endpoints resume from the dashboard or the API.</li>
              </ul>
            </li>
            <li>The legacy <code>X-Signature</code> header is deprecated.</li>
          </ul>
          <pre>
            <code>{`curl -X POST https://api.acme.dev/v2/webhooks \\
  -H "Authorization: Bearer $ACME_KEY" \\
  -d url=https://example.com/hooks`}</code>
          </pre>
          <h3>Retry schedule</h3>
          <table>
            <thead>
              <tr>
                <th>Attempt</th>
                <th>Delay</th>
                <th>Cumulative</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>30 s</td>
                <td>30 s</td>
              </tr>
              <tr>
                <td>2</td>
                <td>5 min</td>
                <td>5 min 30 s</td>
              </tr>
              <tr>
                <td>3</td>
                <td>1 h</td>
                <td>1 h 5 min</td>
              </tr>
            </tbody>
          </table>
          <blockquote>
            <p>Retries saved us from re-running a whole day of billing events after a 40-minute outage.</p>
          </blockquote>
          <hr />
          <p>
            Questions? Reply here or press <kbd>?</kbd> for shortcuts.
          </p>
        </Prose>
      </div>
    </DemoFrame>
  );
}
