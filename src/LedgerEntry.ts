export interface LedgerEntry {
  id: string;           // Unique identifier (e.g., UUID or hash)
  timestamp: Date;      // When the entry was created
  data: string;         // Serialized transaction or event data
  previousHash?: string; // Optional link to previous entry hash for chaining
}

export class EchoLedgerEntry implements LedgerEntry {
  constructor(
    public id: string,
    public timestamp: Date,
    public data: string,
    public previousHash?: string
  ) {}

  toString(): string {
    return `Entry ${this.id} at ${this.timestamp.toISOString()}` + 
           (this.previousHash ? ` (prev: ${this.previousHash})` : "");
  }
}
