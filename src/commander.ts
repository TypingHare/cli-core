import { Command } from 'commander'
import { GENERAL_ERROR } from './exit_codes'
import { constantCase } from 'change-case'

export function getProgram(
    appName: string,
    appVersion: string,
    appDescription: string
): Command {
    const program = new Command()
    program.name(appName).version(appVersion).description(appDescription)

    return program
}

export async function parseAsync(program: Command): Promise<void> {
    try {
        await program.parseAsync()
    } catch (error) {
        const errorMessage =
            error instanceof Error
                ? error.message
                : 'An unknown error occurred.'
        console.error(errorMessage)
        process.exit(GENERAL_ERROR)
    }
}

export function setEnvCommand<E extends object>(
    program: Command,
    env: E
): Command {
    program
        .command('env')
        .description('Display environment information')
        .action(function () {
            for (const [key, value] of Object.entries(env)) {
                console.log(`${constantCase(key)} = ${value}`)
            }
        })

    return program
}
