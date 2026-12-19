#!/usr/bin/env node

import { intro } from './intro.ts';
// import * as p from '@clack/prompts';
import Table from 'cli-table3';
// import * as readline from 'readline';
import { input } from '@inquirer/prompts';
// import { confirm } from '@inquirer/prompts'

async function main(): Promise<any>  {

  /* readline.emitKeypressEvents(process.stdin);

  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
  }

  console.log('tab') */

  const task: string = await input({message: `Add task: `});

    const table: any = new Table({
      head: ['Task', 'Completed', 'Removed'],
      colWidths: [20, 20, 20],
      style:{
        head: ['cyan'],
        border: ['grey']
      }
    });

    table.push(
      // ['Code', 'Some', 'Active', 'None']
      [task]    
    )

    console.log(table.toString());
  
}

intro()
main();
