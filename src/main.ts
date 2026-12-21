#!/usr/bin/env node

import { intro } from "./intro.ts";
// import * as p from '@clack/prompts';
import Table from "cli-table3";
// import * as readline from 'readline';
import { input } from "@inquirer/prompts";
// import { confirm } from '@inquirer/prompts'

async function main(): Promise<any> {
  const table: any = new Table({
    head: ["Task", "Completed", "Removed"],
    colWidths: [15, 15, 15],
    style: {
      head: ["cyan"],
      border: ["grey"],
    },
  });

  let task: any;
  let userResponse: string;
  do {
    task = await input({ message: `Add task: ` });
    userResponse = await input({ message: `Done? Y/N: ` });

    if (task.trim()) {
      table.push([task, "  ", "  "]);
    }
  } while (userResponse.toLowerCase() == "n");

  if (!task.trim()) {
    console.log("Add taks stupid!!");
  }

  console.log(table.toString());
}

intro();
main();
