import { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/xoewkzeb";

const emptyForm = { name: "", email: "", message: "", _gotcha: "" };

const inputClass =
    "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-blue-500";

function validate({ name, email, message }) {
    const errors = {};
    if (!name.trim()) errors.name = "Please enter your name.";
    if (!email.trim()) errors.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(email))
        errors.email = "That email doesn't look right.";
    if (!message.trim()) errors.message = "Please write a message.";
    return errors;
}

function Contact() {
    const [values, setValues] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        setStatus("sending");
        try {
        const res = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
        });

        if (res.ok) {
            setStatus("success");
            setValues(emptyForm);
        } else {
            setStatus("error");
        }
        } catch {
        setStatus("error");
        }
    };

    return (
        <div>
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="mt-2 text-slate-400">
            Got a question or an opportunity? Send me a message.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 lg:col-span-2"
            >
            <div>
                <label htmlFor="name" className="text-sm font-medium">
                Name
                </label>
                <input
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                className={inputClass}
                />
                {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                )}
            </div>

            <div>
                <label htmlFor="email" className="text-sm font-medium">
                Email
                </label>
                <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                className={inputClass}
                />
                {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                )}
            </div>

            <div>
                <label htmlFor="message" className="text-sm font-medium">
                Message
                </label>
                <textarea
                id="message"
                name="message"
                rows="5"
                value={values.message}
                onChange={handleChange}
                className={inputClass}
                />
                {errors.message && (
                <p className="mt-1 text-sm text-red-400">{errors.message}</p>
                )}
            </div>

            <input
                type="text"
                name="_gotcha"
                value={values._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
            />

            <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium hover:bg-blue-500 disabled:opacity-50"
            >
                {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "success" && (
                <p className="text-sm text-green-400">
                Thanks! Your message was sent.
                </p>
            )}
            {status === "error" && (
                <p className="text-sm text-red-400">
                Something went wrong. Please try again, or email me directly.
                </p>
            )}
            </form>

            <aside className="space-y-3 text-sm">
            <h2 className="text-lg font-semibold">Other ways to reach me</h2>
            <p>
                <span className="text-slate-400">Email: </span>
                <a
                href="mailto:jarenorig1224@gmail.com"
                className="text-blue-400 hover:underline"
                >
                jarenorig1224@gmail.com
                </a>
            </p>
            <p>
                <span className="text-slate-400">GitHub: </span>
                <a
                href="https://github.com/jrennn24"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
                >
                github.com/jrennn24
                </a>
            </p>
            <p>
                <span className="text-slate-400">LinkedIn: </span>
                <a
                href="https://www.linkedin.com/in/jaren-orig-21970a384/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
                >
                    Jaren Orig
                </a>
            </p>
            </aside>
        </div>
        </div>
    );
}

export default Contact;