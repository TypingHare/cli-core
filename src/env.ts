import { camelCase, constantCase } from 'change-case'

export function getEnv<E extends object>(defaultEnv: E, prefix: string): E {
    const env = { ...defaultEnv }
    for (const key of Object.keys(process.env)) {
        if (key.startsWith(prefix)) {
            const envKey = camelCase(key.substring(prefix.length))
            if (!(envKey in env)) {
                continue
            }

            const envValue = process.env[key]
            env[envKey as keyof E] = envValue as E[keyof E]
        }
    }

    return env
}

export function getEnvObject<E extends object>(env: E): Record<string, string> {
    const obj: Record<string, string> = {}
    for (const key of Object.keys(env)) {
        obj[constantCase(String(key))] = String(env[key as keyof E])
    }

    return obj
}
