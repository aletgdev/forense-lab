import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CATALOG, LEVEL_LABEL, TYPE_LABEL } from '../src/catalog.ts'

test('el catálogo tiene fichas y sus identificadores son únicos', () => {
  const ids = CATALOG.map((item) => item.id)

  assert.ok(ids.length > 0)
  assert.ok(ids.every((id) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)))
  assert.equal(new Set(ids).size, ids.length)
})

test('las fichas tienen datos para las tarjetas y los filtros', () => {
  for (const item of CATALOG) {
    for (const field of ['title', 'source', 'description', 'size', 'format', 'tools'] as const) {
      assert.ok(item[field].trim(), `${item.id}: falta ${field}`)
    }
    assert.ok(Object.hasOwn(TYPE_LABEL, item.type), `${item.id}: tipo desconocido`)
    assert.ok(Object.hasOwn(LEVEL_LABEL, item.level), `${item.id}: nivel desconocido`)
    assert.ok(item.practice.length > 0, `${item.id}: faltan temas de práctica`)
  }
})

test('los enlaces del catálogo son URLs HTTPS sin credenciales', () => {
  for (const item of CATALOG) {
    const url = new URL(item.url)

    assert.equal(url.protocol, 'https:', item.id)
    assert.equal(url.username, '', item.id)
    assert.equal(url.password, '', item.id)
  }
})
