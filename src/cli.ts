import { Command } from "commander";
import { ledger, addEntry } from "./index";

const program = new Command();

program
  .name("echo-ledger-journal")
  .description("CLI to manage your echo ledger journal")
  .version("1.0.0");

program
  .command("add")
  .description("Add a new ledger entry")
  .argument("<data>", "Data/description for the entry")
  .action(async (data) => {
    await addEntry(data);
    console.log("Entry added!");
  });

program
  .command("list")
  .description("List all ledger entries")
  .action(() => {
    if (ledger.length === 0) {
      console.log("No entries found.");
      return;
    }
    ledger.forEach((entry) => {
      console.log(entry.toString());
    });
  });

program.parseAsync(process.argv);
