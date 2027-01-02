import { describe, it, expect } from 'vitest'
import { validate } from './validateContact'

describe('validate', () => {
    it('flags every empty field', () => {
        const errors = validate({ name: '', email: '', message: '' })
        expect(errors.name).toBeDefined()
        expect(errors.email).toBeDefined()
        expect(errors.message).toBeDefined()
    })

    it('rejects a badly formed email', () => {
        const errors = validate({ name: 'Jaren', email: 'abc', message: 'Hi' })
        expect(errors.email).toBeDefined()
    })

    it('passes with valid data', () => {
        const errors = validate({ name: 'Jaren', email: 'a@b.com', message: 'Hi' })
        expect(errors).toEqual({})
    })
})