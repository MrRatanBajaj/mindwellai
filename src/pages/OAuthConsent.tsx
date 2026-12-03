import { useEffect, useState } from "react";
import { ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type ConsentState = "loading" | "ready" | "error";

const OAuthConsent = () => {
  const authorizationId = new URLSearchParams(window.location.search).get("authorization_id") ?? "";
  const [state, setState] = useState<ConsentState>("loading");
  const [clientName, setClientName] = useState("an app");
  const [requestedScope, setRequestedScope] = useState("");
  const [actionError, setActionError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    const loadAuthorization = async () => {
      if (!authorizationId) {
        setState("error");
        return;
      }

      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (!active) return;

        if (!sessionData.session) {
          const next = `${window.location.pathname}${window.location.search}${window.location.hash}`;
          window.location.replace(`/auth?next=${encodeURIComponent(next)}`);
          return;
        }

        const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
        if (!active) return;
        if (error || !data) {
          setState("error");
          return;
        }

        if (!("authorization_id" in data)) {
          window.location.replace(data.redirect_url);
          return;
        }

        setClientName(data.client.name || "an app");
        setRequestedScope(data.scope);
        setState("ready");
      } catch {
        if (active) setState("error");
      }
    };

    void loadAuthorization();
    return () => {
      active = false;
    };
  }, [authorizationId]);

  const decide = async (approve: boolean) => {
    if (!authorizationId || busy) return;
    setBusy(true);
    setActionError(false);

    try {
      const result = approve
        ? await supabase.auth.oauth.approveAuthorization(authorizationId, { skipBrowserRedirect: true })
        : await supabase.auth.oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true });

      if (result.error || !result.data?.redirect_url) {
        setActionError(true);
        setBusy(false);
        return;
      }

      window.location.assign(result.data.redirect_url);
    } catch {
      setActionError(true);
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-lg rounded-md border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>

        {state === "loading" && (
          <div role="status" className="space-y-3">
            <h1 className="font-display text-2xl text-foreground">Checking connection request</h1>
            <p className="text-sm text-muted-foreground">Please wait while we verify this request.</p>
          </div>
        )}

        {state === "error" && (
          <div role="alert" className="space-y-3">
            <h1 className="font-display text-2xl text-foreground">This request is unavailable</h1>
            <p className="text-sm text-muted-foreground">
              The connection request may have expired or could not be verified. Return to the app you were connecting and try again.
            </p>
          </div>
        )}

        {state === "ready" && (
          <div className="space-y-5">
            <div className="space-y-2">
              <h1 className="font-display text-2xl text-foreground">Connect {clientName} to WellMindAI?</h1>
              <p className="text-sm leading-6 text-muted-foreground">
                If you approve, this app can act with your WellMindAI account according to the access it requested.
              </p>
              {requestedScope && (
                <p className="break-words border-l-2 border-primary/40 pl-3 text-xs text-muted-foreground">
                  Requested access: {requestedScope}
                </p>
              )}
            </div>

            {actionError && (
              <p role="alert" className="text-sm text-destructive">
                We could not finish that decision. Please try again.
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline" disabled={busy} onClick={() => void decide(false)}>
                <X className="mr-2 h-4 w-4" aria-hidden="true" />
                Deny
              </Button>
              <Button disabled={busy} onClick={() => void decide(true)}>
                <ShieldCheck className="mr-2 h-4 w-4" aria-hidden="true" />
                {busy ? "Saving…" : "Approve"}
              </Button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default OAuthConsent;