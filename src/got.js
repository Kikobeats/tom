'use strict'

const { default: got } = require('got')

const URL_AFTER_ORIGIN = /(https?:\/\/[^/"]+)[^"]*/g

const hideRequestSecrets = error => {
  error.message = error.message.replace(URL_AFTER_ORIGIN, '$1')
  delete error.input
  delete error.cause
  Object.defineProperty(error, 'options', { enumerable: false })
  return error
}

module.exports = got.extend({ hooks: { beforeError: [hideRequestSecrets] } })
