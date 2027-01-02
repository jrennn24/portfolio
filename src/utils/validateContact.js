export function validate({ name, email, message }) {
    const errors = {}
    if (!name.trim()) errors.name = 'Please enter your name.'
    if (!email.trim()) errors.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "That email doesn't look right."
    if (!message.trim()) errors.message = 'Please write a message.'
    return errors
}