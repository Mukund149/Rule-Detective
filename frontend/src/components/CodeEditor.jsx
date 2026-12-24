import { useRef } from 'react'

export default function CodeEditor({ value, onChange }) {
  const escaped = useRef(false)

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      escaped.current = true
    } else if (event.key === 'Tab' && !event.shiftKey && !escaped.current) {
      event.preventDefault()
      // insertText keeps the browser's undo history; setRangeText is the fallback.
      if (!document.execCommand('insertText', false, '    ')) {
        const el = event.target
        el.setRangeText('    ', el.selectionStart, el.selectionEnd, 'end')
        onChange(el.value)
      }
    } else if (event.key !== 'Shift') {
      escaped.current = false
    }
  }

  return (
    <>
      <label htmlFor="code">Your rule, in Python</label>
      <textarea
        id="code"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => (escaped.current = false)}
        rows={16}
        wrap="off"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-describedby="code-help"
      />
      <p id="code-help" className="hint">Define accepts(seq) returning True or False. Tab indents; press Escape, then Tab, to leave the editor.</p>
    </>
  )
}
