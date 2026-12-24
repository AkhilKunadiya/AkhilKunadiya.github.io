import { useEditor } from '../context/EditorContext'

/** Outlines a block in edit mode and shows its component name, like a CMS rendering. */
export default function Rendering({ name, children, className = '', controls }) {
  const { editing } = useEditor()
  return (
    <div className={`rendering ${className}${editing ? ' is-editing' : ''}`}>
      {editing && (
        <div className="rendering-bar">
          <span>{name}</span>
          {controls}
        </div>
      )}
      {children}
    </div>
  )
}
