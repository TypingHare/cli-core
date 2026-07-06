import { homedir } from 'os'
import path from 'path'

export function expandHomeDir(_path: string): string {
    return _path.startsWith('~') ? _path.replace(/^~/, homedir()) : _path
}

export function getAbsPath(_path: string): string {
    return path.normalize(expandHomeDir(_path.trim()))
}
