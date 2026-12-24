import { useReducer } from 'react'
import { useToast } from '../context/ToastContext'
import { profile } from '../data/profile'

const empty = { values: { name: '', email: '', message: '' }, touched: {} }

function reducer(state, action) {
  if (action.type === 'change') return { ...state, values: { ...state.values, [action.field]: action.value } }
  if (action.type === 'blur') return { ...state, touched: { ...state.touched, [action.field]: true } }
  if (action.type === 'touchAll') return { ...state, touched: { name: true, email: true, message: true } }
  return empty
}

const validate = ({ name, email, message }) => ({
  ...(!name.trim() && { name: 'Enter your name.' }),
  ...(!/^\S+@\S+\.\S+$/.test(email) && { email: 'Enter an email address like name@company.com.' }),
  ...(message.trim().length < 10 && { message: 'Write at least 10 characters.' }),
})

export default function Contact() {
  const [{ values, touched }, dispatch] = useReducer(reducer, empty)
  const toast = useToast()
  const errors = validate(values)

  const submit = (e) => {
    e.preventDefault()
    dispatch({ type: 'touchAll' })
    const firstError = Object.keys(errors)[0]
    if (firstError) return e.target.elements[firstError].focus()
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    toast('Opening your email app')
  }

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      toast(`Copied ${text}`)
    } catch {
      toast('Copy didn’t work. Select the text instead.')
    }
  }

  const field = (name, label, props = {}) => {
    const { as: Tag = 'input', ...rest } = props
    const error = touched[name] && errors[name]
    return (
      <label>
        <span>{label}</span>
        <Tag
          name={name}
          value={values[name]}
          aria-invalid={Boolean(error)}
          onChange={(e) => dispatch({ type: 'change', field: name, value: e.target.value })}
          onBlur={() => dispatch({ type: 'blur', field: name })}
          {...rest}
        />
        {error && <em>{error}</em>}
      </label>
    )
  }

  return (
    <div className="contact">
      <div className="direct">
        <p>Have a role or a project in mind? Write to me.</p>
        {[profile.email, profile.phone].map((item) => (
          <div className="copyline" key={item}>
            <span>{item}</span>
            <button className="btn quiet" onClick={() => copy(item)}>Copy</button>
          </div>
        ))}
        <p><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        <p><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
      </div>
      <form onSubmit={submit} noValidate>
        {field('name', 'Your name', { autoComplete: 'name' })}
        {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
        {field('message', 'Message', { as: 'textarea', rows: 5 })}
        <button className="btn solid">Write email</button>
      </form>
    </div>
  )
}
