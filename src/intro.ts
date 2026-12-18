import * as p from '@clack/prompts';
import color from 'picocolors';


export function intro(): void {
  p.intro(
    `${color.bgWhiteBright(color.black(`Hello, Welcome to ${color.bold('TaskForge')}`))}`,
  )
}
