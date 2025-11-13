const fs = require('fs')
const child_process = require('child_process')
const content1 = fs.readFileSync('./package.json', 'utf-8')
const content2 = fs.readFileSync('./package-lock.json', 'utf-8')

const content = content1 + content2
const hash = getHash(content)

function install() {
  const fileName = '.quick-install'
  try {
    if (fs.readFileSync(fileName) == hash) {
      console.log('跳过npm install')
      return
    }
  } catch (e) {}

  child_process
    .exec('npm install --registry=https://registry.npmmirror.com', (err, stdout) => {
      console.log(stdout)
    })
    .on('exit', (code) => {
      if (code == 0) {
        fs.writeFileSync(fileName, hash)
      }
    })
}

install()

function getHash(str) {
  let c = 1
  for (const k in str) {
    c = c * (k % str.charCodeAt(k)) + k
    c = c % 100000000000
  }
  return c.toString()
}
