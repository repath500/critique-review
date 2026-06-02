#!/usr/bin/env node

const { spawnSync } = require('node:child_process')

const DEFAULT_REPO = 'repath500/critique-review'
const DEFAULT_SKILL = 'critique-review'

function printHelp() {
  process.stdout.write(`critique-review

Install the critique-review skill into the Skills CLI.

Usage:
  npx critique-review
  npx critique-review install
  npx critique-review print
  npx critique-review install --repo owner/repo --skill critique-review
  npx critique-review install --dry-run

Commands:
  install   Install the skill with the Skills CLI (default)
  print     Print the underlying install command
  help      Show this message

Options:
  --repo <value>   GitHub repo or URL to install from
  --skill <value>  Skill name inside the repo
  --dry-run        Print the command without executing it
  -h, --help       Show help
`)
}

function fail(message) {
  process.stderr.write(`${message}\n`)
  process.exit(1)
}

function parseArgs(argv) {
  const result = {
    command: 'install',
    repo: DEFAULT_REPO,
    skill: DEFAULT_SKILL,
    dryRun: false,
  }

  const positional = []

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]

    if (arg === '--repo') {
      result.repo = argv[i + 1]
      i += 1
      continue
    }

    if (arg.startsWith('--repo=')) {
      result.repo = arg.slice('--repo='.length)
      continue
    }

    if (arg === '--skill') {
      result.skill = argv[i + 1]
      i += 1
      continue
    }

    if (arg.startsWith('--skill=')) {
      result.skill = arg.slice('--skill='.length)
      continue
    }

    if (arg === '--dry-run') {
      result.dryRun = true
      continue
    }

    if (arg === '-h' || arg === '--help' || arg === 'help') {
      result.command = 'help'
      continue
    }

    positional.push(arg)
  }

  if (positional[0]) {
    result.command = positional[0]
  }

  if (!result.repo) fail('Missing value for --repo')
  if (!result.skill) fail('Missing value for --skill')

  return result
}

function toRepoArg(repo) {
  if (repo.startsWith('http://') || repo.startsWith('https://')) {
    return repo
  }
  return repo
}

function buildInstallArgs(options) {
  return ['--yes', 'skills', 'add', toRepoArg(options.repo), '--skill', options.skill]
}

function printCommand(args) {
  process.stdout.write(`npx ${args.join(' ')}\n`)
}

function runInstall(options) {
  const args = buildInstallArgs(options)

  if (options.dryRun) {
    printCommand(args)
    return
  }

  printCommand(args)

  const binary = process.platform === 'win32' ? 'npx.cmd' : 'npx'
  const result = spawnSync(binary, args, { stdio: 'inherit' })

  if (result.error) {
    fail(`Failed to run npx: ${result.error.message}`)
  }

  process.exit(result.status ?? 1)
}

const options = parseArgs(process.argv.slice(2))

if (options.command === 'help') {
  printHelp()
  process.exit(0)
}

if (options.command === 'print') {
  printCommand(buildInstallArgs(options))
  process.exit(0)
}

if (options.command !== 'install') {
  fail(`Unknown command: ${options.command}`)
}

runInstall(options)
