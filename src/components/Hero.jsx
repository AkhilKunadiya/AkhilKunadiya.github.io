import { useEditor } from '../context/EditorContext'
import { profile } from '../data/profile'
import photo from '../assets/akhil.webp'
import resume from '../assets/Akhil_Kunadiya_Resume.pdf?inline'
import Rendering from './Rendering'

export default function Hero() {
  const { editing, headline, setHeadline } = useEditor()

  return (
    <section className="hero" id="top">
      <Rendering name="<Hero />" className="hero-copy">
        <h1>{profile.name}</h1>
        <p
          className="headline"
          contentEditable={editing}
          suppressContentEditableWarning
          aria-label={editing ? 'Headline, editable' : undefined}
          onBlur={(e) => editing && setHeadline(e.currentTarget.textContent.trim() || profile.headline)}
        >
          {headline}
        </p>
        <p className="about">{profile.about}</p>
        <div className="actions">
          <a className="btn solid" href="#contact">Get in touch</a>
          <a className="btn" href={resume} download="Akhil_Kunadiya_Resume.pdf">Download resume</a>
        </div>
        <p className="where">
          {profile.location}. Find me on <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a> and{' '}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
        </p>
      </Rendering>
      <Rendering name="<Portrait />" className="portrait">
        <img src={photo} alt={`Portrait of ${profile.name}`} />
      </Rendering>
    </section>
  )
}
