"use client";

import { useState } from "react";
import { CheckCircle2, PenLine, Shield } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useSignContract } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import type { ContractSignature } from "@/types";
import { cn } from "@/lib/utils";

interface DigitalSignaturePanelProps {
  contractId: string;
  signatures: ContractSignature[];
  canSignAs?: "company" | "freelancer" | null;
}

export function DigitalSignaturePanel({
  contractId,
  signatures,
  canSignAs,
}: DigitalSignaturePanelProps) {
  const signContract = useSignContract();
  const [typedSignature, setTypedSignature] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSign = () => {
    if (!canSignAs || !typedSignature.trim()) {
      toast.error("Please type your full legal name to sign");
      return;
    }
    if (!agreed) {
      toast.error("Please agree to the terms before signing");
      return;
    }

    signContract.mutate(
      {
        contractId,
        party: canSignAs,
        signatureData: typedSignature.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Contract signed successfully");
          setTypedSignature("");
          setAgreed(false);
        },
        onError: () => toast.error("Failed to sign contract"),
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {signatures.map((sig) => (
          <div
            key={sig.party}
            className={cn(
              "rounded-xl border p-5",
              sig.signedAt
                ? "border-emerald-500/30 bg-emerald-500/5"
                : "border-border-subtle border-dashed"
            )}
          >
            <div className="flex items-center justify-between">
              <Badge variant={sig.party === "company" ? "default" : "secondary"}>
                {sig.party === "company" ? "Company" : "Freelancer"}
              </Badge>
              {sig.signedAt ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : (
                <PenLine className="h-5 w-5 text-muted-foreground" />
              )}
            </div>

            <div className="mt-4">
              <p className="text-body-xs text-muted-foreground">{sig.signerRole}</p>
              <p className="text-body-sm font-medium">{sig.signerName}</p>
              <p className="text-caption text-muted-foreground">{sig.signerEmail}</p>
            </div>

            {sig.signedAt && sig.signatureData ? (
              <div className="mt-4 border-t border-border-subtle pt-4">
                <p
                  className="font-['Brush_Script_MT',cursive] text-2xl text-foreground"
                  style={{ fontFamily: "'Segoe Script', 'Brush Script MT', cursive" }}
                >
                  {sig.signatureData}
                </p>
                <p className="mt-2 text-caption text-muted-foreground">
                  Signed {formatDate(sig.signedAt)}
                  {sig.ipAddress && ` · IP ${sig.ipAddress}`}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-body-sm text-muted-foreground">
                Awaiting signature
              </p>
            )}
          </div>
        ))}
      </div>

      {canSignAs && (
        <div className="rounded-xl border border-brand-purple-500/30 bg-brand-subtle/30 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Shield className="h-4 w-4 text-brand-purple-400" />
            <h4 className="text-body-sm font-semibold">Sign this contract</h4>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signature">Type your full legal name</Label>
              <Input
                id="signature"
                placeholder="Your full name as signature"
                value={typedSignature}
                onChange={(e) => setTypedSignature(e.target.value)}
              />
            </div>

            {typedSignature && (
              <div className="rounded-lg border border-border-subtle bg-surface/50 p-4">
                <p className="text-caption text-muted-foreground mb-1">Preview</p>
                <p
                  className="text-3xl text-foreground"
                  style={{ fontFamily: "'Segoe Script', 'Brush Script MT', cursive" }}
                >
                  {typedSignature}
                </p>
              </div>
            )}

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-brand-purple-500"
              />
              <span className="text-body-xs text-muted-foreground">
                I agree that my typed name constitutes a legally binding electronic
                signature under the ESIGN Act and UETA.
              </span>
            </label>

            <Button
              onClick={handleSign}
              disabled={signContract.isPending || !typedSignature || !agreed}
              className="w-full sm:w-auto"
            >
              {signContract.isPending ? "Signing…" : "Sign Contract"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
