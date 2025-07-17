import { EchoLedgerEntry } from "./LedgerEntry";
import { saveLedger, loadLedger } from "./ledgerPersistence";

export const ledger: EchoLedgerEntry[] = [];

export async function addEntry(data: string): Promise<void> {
  const previous = ledger[ledger.length - 1];
  const previousHash = previous ? previous.id : undefined;

  const id = Math.random().toString(36).slice(2, 10);
  const entry: EchoLedgerEntry = new EchoLedgerEntry(id, new Date(), data, previousHash);

  ledger.push(entry);
  console.log(entry.toString());

  await saveLedger(ledger);
}

// Export main only if you want to call it explicitly (not required for CLI)
export async function initializeLedger(): Promise<void> {
  await loadLedger(ledger);

  if (ledger.length === 0) {
    await addEntry("Initial ledger entry");
    await addEntry("Second transaction recorded");
    await addEntry("Third entry with important data");
  } else {
    console.log("Ledger loaded with", ledger.length, "entries");
  }
}

// Immediately initialize the ledger on startup unless using from CLI
if (require.main === module) {
  initializeLedger();
}
