'use strict'

const { default: got } = require('got')

const URL_AFTER_ORIGIN = /(https?:\/\/[^/\s"]+)[^\s"]*/g

const hideRequestSecrets = error => {
  error.message = error.message.replace(URL_AFTER_ORIGIN, '$1')
  Object.defineProperty(error, 'options', { enumerable: false })
  return error
}

module.exports = got.extend({ hooks: { beforeError: [hideRequestSecrets] } })
