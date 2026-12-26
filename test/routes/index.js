'use strict'

const { reduce, forEach } = require('lodash')
const { listen } = require('async-listen')
const { URL } = require('url')
const test = require('ava')
const got = require('got').default.extend({ retry: { limit: 0 } })

const { createConfig: createMockConfig } = require('../helpers')
const { createTom, createConfig, createServer, createRoutes } = require('../..')

const config = createConfig(createMockConfig())
const routes = createRoutes(config)

const getApiUrl = async t => {
  const server = await createServer(routes)
  const url = await listen(server)
  t.teardown(() => server.close())
  return url
}

const allRoutes = reduce(
  createTom(),
  (acc, cmd, cmdName) => {
    forEach(cmd, (fn, actionName) => {
      acc.push(`/${cmdName}/${actionName}`)
    })
    return acc
  },
  []
)
;['/', '/robots.txt', '/favicon.ico'].forEach(pathname => {
  test(pathname, async t => {
    const apiUrl = await getApiUrl(t)
    const { statusCode } = await got(new URL(pathname, apiUrl))
    t.is(statusCode, 204)
  })
})

allRoutes.forEach(pathname => {
  test(`OPTIONS ${pathname}`, async t => {
    const apiUrl = await getApiUrl(t)
    const { statusCode } = await got(new URL(pathname, apiUrl), {
      method: 'OPTIONS'
    })
    t.is(statusCode, 204)
  })
})

test('payment only exposes the webhook', t => {
  t.deepEqual(Object.keys(createTom(createMockConfig()).payment), ['webhook'])
})

;['/payment/session', '/payment/update'].forEach(pathname => {
  test(`POST ${pathname} is not served`, async t => {
    const apiUrl = await getApiUrl(t)
    const { statusCode, body } = await got.post(new URL(pathname, apiUrl), {
      json: {},
      throwHttpErrors: false,
      responseType: 'json'
    })
    t.is(statusCode, 405)
    t.deepEqual(body, { status: 'fail', message: 'HTTP Method Not Allowed' })
  })
})

test('unmatched route', async t => {
  const apiUrl = await getApiUrl(t)
  const { statusCode, body } = await got(new URL('/foo/bar', apiUrl), {
    throwHttpErrors: false,
    responseType: 'json'
  })
  t.is(statusCode, 405)
  t.deepEqual(body, { status: 'fail', message: 'HTTP Method Not Allowed' })
})
