import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type FormStatus = "idle" | "success" | "error";

const NieuwsbriefForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const { data, error } = await supabase.functions.invoke("verstuur-aanvraag", {
        body: {
          bron: "nieuwsbrief",
          service_type: "Nieuwsbriefaanmelding",
          email,
        },
      });

      if (error || (data as { error?: string } | null)?.error) {
        throw new Error((data as { error?: string } | null)?.error || error?.message || "Aanmelden mislukt");
      }

      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          aria-label="E-mailadres"
          placeholder="Jouw e-mailadres"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-2.5 rounded-md border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-cta !py-2.5 !px-6 !text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Aanmelden
        </button>
      </form>
      {status === "success" && (
        <p role="status" className="mt-3 text-sm text-foreground">
          Bedankt voor je aanmelding.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-foreground">
          Aanmelden is niet gelukt. Probeer het later opnieuw of mail naar algemeen@automobieltaxaties.nl.
        </p>
      )}
    </div>
  );
};

export default NieuwsbriefForm;
