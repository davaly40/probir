import type { ReactionResult, ReactionVariant } from "./session";

export function reactionVariant(result: ReactionResult | null): ReactionVariant {
  return result?.variant === "adult" ? "adult" : "child";
}

export function reactionReading(variant: ReactionVariant) {
  if (variant === "adult") {
    return "Pogoci su dodiri na kvadrat. Propušteni dodiri su kvadrati bez odgovora. Dodiri kad je trebalo stati su dodiri na krug ili trokut. Točno propušteni znakovi su krugovi i trokuti bez dodira, i to je ispravan odgovor. Veći broj takvih dodira znači da se pokret u ovom prolazu češće nije zaustavio. Sporiji uspjeli dodir znači da je od kvadrata do dodira prošlo više vremena. Brojke opisuju ovaj prolaz i nisu dijagnoza.";
  }
  return "Pogoci su dodiri na kvadrat. Propušteni dodiri su kvadrati bez odgovora. Dodiri kad je trebalo stati su dodiri na krug. Točno propušteni znakovi su krugovi bez dodira, i to je ispravan odgovor. Veći broj dodira na krug znači da se pokret u ovom prolazu češće nije zaustavio. Sporiji uspjeli dodir znači da je od kvadrata do dodira prošlo više vremena. Brojke opisuju ovaj prolaz i nisu dijagnoza.";
}
