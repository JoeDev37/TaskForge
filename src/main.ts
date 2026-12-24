#!/usr/bin/env node

import { intro } from "./intro.ts";
// import * as p from '@clack/prompts';
import Table from "cli-table3";
// import * as readline from 'readline';
import { input } from "@inquirer/prompts";
// import { confirm } from '@inquirer/prompts'

interface Task {
    id: number;
    name: string;
    completed: boolean | string;
}
async function main(): Promise<any> {
  const table: any = new Table({
    head: ["ID", "Task", "Completed", "Removed"],
    colWidths: [5, 15, 15, 15],
    style: {
      head: ["cyan"],
      border: ["grey"],
    },
  });

  let task: any;
  let userResponse: string;
  let tskNum: number = 0;
        
  do {
    task = await input({ message: `Add task: ` });
    userResponse = await input({ message: `Done? Y/N: ` });

    if (task.trim()) {
      tskNum++;
      table.push([tskNum, task, "  ", "  "]);
    }
  } while (userResponse.toLowerCase() == "n");
  
  if (!task.trim()) {
    console.log("Add taks stupid!!");
  }

  console.log(table.toString());
}

intro();
main();
