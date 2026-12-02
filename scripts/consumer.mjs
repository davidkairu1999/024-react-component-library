import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
execFileSync('npm',['pack','--ignore-scripts'],{stdio:'inherit'})
// Only this locally built artifact changes; third-party dependency versions stay locked.
const lock=JSON.parse(readFileSync('fixture/package-lock.json','utf8'))
lock.packages['node_modules/element-react-kit'].integrity='sha512-'+createHash('sha512').update(readFileSync('element-react-kit-1.0.0.tgz')).digest('base64')
writeFileSync('fixture/package-lock.json',JSON.stringify(lock,null,2)+'\n')
execFileSync('npm',['--prefix','fixture','ci'],{stdio:'inherit'})
execFileSync('npm',['--prefix','fixture','run','build'],{stdio:'inherit'})
