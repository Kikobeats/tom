'use strict'

const { default: got } = require('got')

const URL_AFTER_ORIGIN = /(https?:\/\/[^/]+)\/.*/

const hideRequestSecrets = error => {
  error.message =
    error.code === 'ERR_BODY_PARSE_FAILURE'
      ? `Response body is not valid JSON in "${error.options.url.origin}"`
      : error.message.replace(URL_AFTER_ORIGIN, '$1')
  delete error.input
  delete error.cause
  Object.defineProperty(error, 'options', { enumerable: false })
  return error
}

module.exports = got.extend({ hooks: { beforeError: [hideRequestSecrets] } })
