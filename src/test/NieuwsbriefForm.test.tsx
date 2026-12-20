import { act, fireEvent, render, screen } from "@testing-library/react";
import NieuwsbriefForm from "@/components/NieuwsbriefForm";
import { supabase } from "@/integrations/supabase/client";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: {
      invoke: vi.fn(),
    },
  },
}));

const invokeMock = vi.mocked(supabase.functions.invoke);

describe("NieuwsbriefForm", () => {
  beforeEach(() => {
    invokeMock.mockReset();
  });

  it("verstuurt de aanmelding en toont een bevestiging", async () => {
    let resolveInvoke: (value: { data: { success: boolean }; error: null }) => void = () => {};
    invokeMock.mockImplementation(() => new Promise((resolve) => {
      resolveInvoke = resolve;
    }));

    render(<NieuwsbriefForm />);
    fireEvent.change(screen.getByLabelText("E-mailadres"), { target: { value: "test@example.nl" } });
    fireEvent.click(screen.getByRole("button", { name: "Aanmelden" }));

    expect(screen.getByRole("button", { name: "Aanmelden" })).toBeDisabled();

    await act(async () => {
      resolveInvoke({ data: { success: true }, error: null });
    });

    expect(await screen.findByText("Bedankt voor je aanmelding.")).toBeInTheDocument();
    expect(invokeMock).toHaveBeenCalledWith("verstuur-aanvraag", {
      body: {
        bron: "nieuwsbrief",
        service_type: "Nieuwsbriefaanmelding",
        email: "test@example.nl",
      },
    });
    expect(screen.getByLabelText("E-mailadres")).toHaveValue("");
    expect(screen.getByRole("button", { name: "Aanmelden" })).toBeEnabled();
  });

  it("toont een foutmelding als versturen mislukt", async () => {
    invokeMock.mockResolvedValue({ data: null, error: new Error("Mislukt") } as never);

    render(<NieuwsbriefForm />);
    fireEvent.change(screen.getByLabelText("E-mailadres"), { target: { value: "test@example.nl" } });
    fireEvent.click(screen.getByRole("button", { name: "Aanmelden" }));

    expect(await screen.findByText("Aanmelden is niet gelukt. Probeer het later opnieuw of mail naar algemeen@automobieltaxaties.nl.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Aanmelden" })).toBeEnabled();
  });
});
