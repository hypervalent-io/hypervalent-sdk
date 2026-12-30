import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { parseArgs } from 'node:util'

import { createClient } from '../client'
import { isHypervalentError } from '../errors'
import { readCatalog, renderSchema } from '../typegen'

import { pullProblem, pullTokens } from './tokens'

const USAGE = `Usage: hypervalent-sdk <command> [options]

  typegen --project <slug> --out <file>
      Writes a typed schema for createClient({ schema }).

  tokens pull [@version] --project <slug> --out <file>
      Writes the project's design tokens: the stylesheet for a .css file, the
      W3C tokens JSON for a .json file, the SwiftUI file for a .swift file or
      the Jetpack Compose file for a .kt file. The version is a release (@1.4.2), the
      newest release of a major version (@1) or the stable release (@stable).
      Without one: the stable release, or the saved tokens in a project that
      does not use releases.

The token comes from the HYPERVALENT_TOKEN environment variable, so it stays out
of your shell history.

  --project <slug>    The project. May be omitted on a project-narrowed token.
  --out <file>        The file to write.
  --status <status>   typegen: published (default), or draft for the working
                      structure, which needs a read_write token.
  --scheme <slug>     tokens pull, .json only: one color scheme's values.
  --org <slug>        The org id. Read from the token when omitted.
  --base-url <url>    Defaults to https://api.hypervalent.io.
`

export interface CliIo {
  env: Record<string, string | undefined>
  stdout: (text: string) => void
  stderr: (text: string) => void
  fetch?: typeof fetch
}

async function write(file: string, text: string) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, text)
}

/** Answers the exit code. */
export async function run(argv: string[], io: CliIo): Promise<number> {
  const fail = (message: string) => {
    io.stderr(`${message}\n`)
    return 1
  }
  let parsed
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        'project': { type: 'string' },
        'out': { type: 'string' },
        'status': { type: 'string' },
        'scheme': { type: 'string' },
        'org': { type: 'string' },
        'base-url': { type: 'string' },
        'help': { type: 'boolean', short: 'h' }
      }
    })
  }
  catch (error) {
    return fail(`${(error as Error).message}\n\n${USAGE}`)
  }
  const { values, positionals } = parsed
  if (values.help) {
    io.stdout(USAGE)
    return 0
  }
  const [command, subcommand, ref, ...extra] = positionals
  const typegen = command === 'typegen' && positionals.length === 1
  const pull = command === 'tokens' && subcommand === 'pull' && extra.length === 0
  if (!typegen && !pull) return fail(USAGE)
  if (!values.out) return fail(`--out is required.\n\n${USAGE}`)
  const { out } = values
  if (typegen && values.scheme !== undefined) return fail('--scheme is an option of tokens pull.')
  if (pull && values.status !== undefined) return fail('--status is an option of typegen. tokens pull reads published tokens only.')
  const status = values.status ?? 'published'
  if (status !== 'published' && status !== 'draft') return fail('--status must be published or draft.')
  const project = values.project ? { project: values.project } : {}
  const pullOptions = { out, ...project, ...(ref === undefined ? {} : { ref }), ...(values.scheme === undefined ? {} : { scheme: values.scheme }) }
  const problem = pull && pullProblem(pullOptions)
  if (problem) return fail(problem)
  const token = io.env.HYPERVALENT_TOKEN
  if (!token) return fail('Set HYPERVALENT_TOKEN to an API token.')

  try {
    const hv = createClient({
      token,
      ...(values.org ? { org: values.org } : {}),
      ...(values['base-url'] ? { baseUrl: values['base-url'] } : {}),
      ...(io.fetch ? { fetch: io.fetch } : {})
    })
    if (pull) {
      // Read in full first, so a refusal leaves the file from the last run alone.
      const { body, from } = await pullTokens(hv, pullOptions)
      await write(out, body)
      io.stdout(`Wrote ${out}: ${from}.\n`)
      return 0
    }
    const catalog = await readCatalog(hv, { status, ...project })
    const { source, warnings } = renderSchema(catalog)
    await write(out, source)
    for (const warning of warnings) io.stderr(`warning: ${warning}\n`)
    io.stdout(`Wrote ${out}: ${catalog.doctypes.length} document types, ${catalog.taxonomies.length} taxonomies, ${catalog.molecules.length} molecules, ${catalog.atoms.length} atoms (${status}) from project ${catalog.project.slug}.\n`)
    return 0
  }
  catch (error) {
    if (isHypervalentError(error)) return fail(`${error.code}: ${error.message}`)
    return fail(error instanceof Error ? error.message : String(error))
  }
}
