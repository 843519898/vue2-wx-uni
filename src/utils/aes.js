import aesjs from 'aes-js'

export async function aesEncrypt(text, keyWord = '9rDal3705V6xVMLL') {
  const textBytes = aesjs.utils.utf8.toBytes(text)

  // The key and IV need to be 16 bytes for AES-128
  const key = aesjs.utils.utf8.toBytes(keyWord)
  const iv = key

  // CBC mode encryption
  const aesCbc = new aesjs.ModeOfOperation.cbc(key, iv)
  const encryptedBytes = aesCbc.encrypt(aesjs.padding.pkcs7.pad(textBytes))
  const encryptedBase64 = uint8ArrayToBase64(encryptedBytes)
  // console.log('Encrypted data (base64): ', encryptedBase64)
  return encryptedBase64
}

export async function aesDecrypt(text, keyWord = '9rDal3705V6xVMLL') {
  const textBytes = aesjs.utils.hex.toBytes(base64ToHex(text))

  const key = aesjs.utils.utf8.toBytes(keyWord)
  const iv = key

  const aesCbc = new aesjs.ModeOfOperation.cbc(key, iv)
  const decryptedBytes = aesCbc.decrypt(textBytes)
  const unpaddedBytes = aesjs.padding.pkcs7.strip(decryptedBytes)
  const decryptedText = aesjs.utils.utf8.fromBytes(unpaddedBytes)
  // console.log('Decrypted text: ', decryptedText)
  return decryptedText
}

function uint8ArrayToBase64(uint8Array) {
  const base64Characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let base64String = ''
  let padding = 0

  for (let i = 0; i < uint8Array.length; i += 3) {
    const a = uint8Array[i]
    const b = uint8Array[i + 1]
    const c = uint8Array[i + 2]

    const triplet = (a << 16) | (b << 8) | c

    base64String += base64Characters[(triplet >> 18) & 63]
    base64String += base64Characters[(triplet >> 12) & 63]
    base64String += base64Characters[(triplet >> 6) & 63]
    base64String += base64Characters[triplet & 63]
  }

  // Add padding.
  if (uint8Array.length % 3 === 2) {
    base64String = base64String.substring(0, base64String.length - 1) + '='
    padding++
  } else if (uint8Array.length % 3 === 1) {
    base64String = base64String.substring(0, base64String.length - 2) + '=='
    padding += 2
  }

  return base64String
}

function base64ToHex(base64) {
  var raw = base64ToRaw(base64)
  var hex = ''

  for (var i = 0; i < raw.length; i++) {
    var _hex = raw[i].toString(16)
    hex += _hex.length == 2 ? _hex : '0' + _hex
  }

  return hex
}

function base64ToRaw(base64) {
  var base64chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  var padding = base64.indexOf('=')
  var input = padding > -1 ? base64.slice(0, padding) : base64
  var bits = ''
  var raw = []

  for (let i = 0; i < input.length; i++) {
    var index = base64chars.indexOf(input[i])
    bits += index.toString(2).padStart(6, '0')
  }

  for (let i = 0; i + 8 <= bits.length; i += 8) {
    raw.push(parseInt(bits.slice(i, i + 8), 2))
  }

  return raw
}
