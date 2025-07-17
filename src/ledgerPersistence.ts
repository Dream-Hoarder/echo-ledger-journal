import * as fs from "fs/promises";
import { EchoLedgerEntry } from "./LedgerEntry";

const ledgerFile = "./ledger.json";

// Pass the ledger array so this module can be generic
export async function saveLedger(ledger: EchoLedgerEntry[]) {
  await fs.writeFile(ledgerFile, JSON.stringify(ledger, null, 2));
}

export async function loadLedger(ledger: EchoLedgerEntry[]) {
  try {
    const data = await fs.readFile(ledgerFile, "utf-8");
    const rawEntries = JSON.parse(data);
    ledger.length = 0; // Clear current ledger
    rawEntries.forEach((e: any) => {
      ledger.push(new EchoLedgerEntry(e.id, new Date(e.timestamp), e.data, e.previousHash));
    });
  } catch {
    // File might not exist yet — that's okay
  }
}
