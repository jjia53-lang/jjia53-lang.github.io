/**
 * Contact form submission adapters for static hosting.
 *
 * Configure at build time (optional):
 *   NEXT_PUBLIC_CONTACT_FORM_PROVIDER=mailto | formspree | web3forms
 *   NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=<Formspree form URL>
 *   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=<Web3Forms access key>
 *
 * Never put private API secrets in the frontend. Prefer public form endpoints
 * or access keys designed for browser use. For Tencent Cloud Functions or
 * other backends, add a new adapter implementing ContactFormAdapter.
 */

export type ContactFormPayload = {
  name: string;
  email: string;
  company: string;
  roleOrOpportunity: string;
  message: string;
  /** Honeypot — must stay empty for real users */
  website: string;
  recipientEmail: string;
};

export type ContactFormMethod = "mailto" | "formspree" | "web3forms" | "none";

export type ContactFormResult =
  | {
      ok: true;
      method: ContactFormMethod;
      /** mailto opened a client draft — not a confirmed delivery */
      kind: "mailto_opened" | "submitted" | "ignored";
    }
  | {
      ok: false;
      method: ContactFormMethod;
      kind: "error";
      error: string;
    };

export type ContactFormAdapter = {
  readonly method: ContactFormMethod;
  /** True when a remote form API is configured (not mailto-only). */
  readonly isRemoteConfigured: boolean;
  submit(payload: ContactFormPayload): Promise<ContactFormResult>;
};

export type ContactFormProvider =
  | "mailto"
  | "formspree"
  | "web3forms";

function readProvider(): ContactFormProvider {
  const raw = (process.env.NEXT_PUBLIC_CONTACT_FORM_PROVIDER ?? "mailto")
    .trim()
    .toLowerCase();

  if (raw === "formspree" || raw === "web3forms" || raw === "mailto") {
    return raw;
  }

  return "mailto";
}

function readFormspreeEndpoint(): string | null {
  const value = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();
  return value && value.length > 0 ? value : null;
}

function readWeb3FormsKey(): string | null {
  const value = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return value && value.length > 0 ? value : null;
}

function buildMailtoBody(payload: ContactFormPayload): string {
  return [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company / Organization: ${payload.company || "(not provided)"}`,
    `Role or Opportunity: ${payload.roleOrOpportunity || "(not provided)"}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

export function createMailtoAdapter(): ContactFormAdapter {
  return {
    method: "mailto",
    isRemoteConfigured: false,
    async submit(payload) {
      if (payload.website.trim().length > 0) {
        return { ok: true, method: "mailto", kind: "ignored" };
      }

      const subject = encodeURIComponent(
        `Contact from alfredjia.com — ${payload.name}`,
      );
      const body = encodeURIComponent(buildMailtoBody(payload));
      const href = `mailto:${payload.recipientEmail}?subject=${subject}&body=${body}`;

      if (typeof window !== "undefined") {
        window.location.href = href;
      }

      return { ok: true, method: "mailto", kind: "mailto_opened" };
    },
  };
}

export function createFormspreeAdapter(endpoint: string): ContactFormAdapter {
  return {
    method: "formspree",
    isRemoteConfigured: true,
    async submit(payload) {
      if (payload.website.trim().length > 0) {
        return { ok: true, method: "formspree", kind: "ignored" };
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            company: payload.company,
            roleOrOpportunity: payload.roleOrOpportunity,
            message: payload.message,
            _gotcha: payload.website,
          }),
        });

        if (!response.ok) {
          return {
            ok: false,
            method: "formspree",
            kind: "error",
            error: `Formspree responded with ${response.status}`,
          };
        }

        return { ok: true, method: "formspree", kind: "submitted" };
      } catch {
        return {
          ok: false,
          method: "formspree",
          kind: "error",
          error: "Network error while submitting to Formspree",
        };
      }
    },
  };
}

export function createWeb3FormsAdapter(accessKey: string): ContactFormAdapter {
  return {
    method: "web3forms",
    isRemoteConfigured: true,
    async submit(payload) {
      if (payload.website.trim().length > 0) {
        return { ok: true, method: "web3forms", kind: "ignored" };
      }

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: payload.name,
            email: payload.email,
            company: payload.company,
            role_or_opportunity: payload.roleOrOpportunity,
            message: payload.message,
            botcheck: payload.website,
            subject: `Contact from alfredjia.com — ${payload.name}`,
          }),
        });

        const data = (await response.json()) as { success?: boolean };

        if (!response.ok || !data.success) {
          return {
            ok: false,
            method: "web3forms",
            kind: "error",
            error: "Web3Forms submission failed",
          };
        }

        return { ok: true, method: "web3forms", kind: "submitted" };
      } catch {
        return {
          ok: false,
          method: "web3forms",
          kind: "error",
          error: "Network error while submitting to Web3Forms",
        };
      }
    },
  };
}

/**
 * Resolve the active adapter. Falls back to mailto when a remote provider
 * is selected but not fully configured — never silently fakes success.
 */
export function createContactFormAdapter(): ContactFormAdapter {
  const provider = readProvider();

  if (provider === "formspree") {
    const endpoint = readFormspreeEndpoint();
    if (endpoint) return createFormspreeAdapter(endpoint);
  }

  if (provider === "web3forms") {
    const key = readWeb3FormsKey();
    if (key) return createWeb3FormsAdapter(key);
  }

  return createMailtoAdapter();
}

export function getConfiguredContactFormMethod(): ContactFormMethod {
  return createContactFormAdapter().method;
}

export function isRemoteContactFormConfigured(): boolean {
  return createContactFormAdapter().isRemoteConfigured;
}
