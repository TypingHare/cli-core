import { $ } from 'bun'

export function joinCommandSequence(...commandSequence: string[]): string {
    return commandSequence.join(' && ')
}

export interface ExternalCommandOptions {
    cwd?: string
    env?: Record<string, string>
}

export async function runExternalCommand(
    command: string,
    options: ExternalCommandOptions
): Promise<[number, string, string]> {
    const shell = (await $`echo $SHELL`.text()).trim()
    const proc = Bun.spawn([shell, '-c', command], {
        cwd: options.cwd,
        env: { ...process.env, ...options.env },
    })

    const [stdout, stderr, exitCode] = await Promise.all([
        new Response(proc.stdout).text(),
        new Response(proc.stderr).text(),
        proc.exited,
    ])

    return [exitCode, stdout, stderr]
}
