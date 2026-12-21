#!/usr/bin/env node

import { intro } from './intro.ts';
// import * as p from '@clack/prompts';
import Table from 'cli-table3';
// import * as readline from 'readline';
import { input } from '@inquirer/prompts';
// import { confirm } from '@inquirer/prompts'

async function main(): Promise<any>  {

  const task: any = await input({message:`Add task: `});

    const table: any = new Table({
      head: ['Task', 'Completed', 'Removed'],
      colWidths: [15, 15, 15],
      style:{
        head: ['cyan'],
        border: ['grey']
      }
    });
    
///////////////// task == string, column == ok between 'completed' and 'removed';
///////////////// task == array, column == !ok between 'completed' and 'removed';
///////////////// why? -i have no idea.
//////////////// YES! fixed it because the array contains 3 elements(task, completed, removed) i should've at least add empty elements 

  if (!task.trim()) {
    console.log('Add tasks stupid!!');
  } else {
    table.push(
      [task, '  ', '  ']
    )

     console.log(table.toString());
  }

  
}

intro()
main();
