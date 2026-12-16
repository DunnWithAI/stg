;(() => {
  const get = (s, root = document) => root.querySelector(s)
  const nav = get('#nav'),
    toggle = get('#toggle')
  if (nav) {
    // Only preload a likely next public menu destination, never forms, private links or shared plans.
    const connection = navigator.connection
    if (matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !connection?.saveData && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType)) {
      const queued = new Set()
      for (const a of nav.querySelectorAll('a[href^="/"]')) {
        let timer
        a.addEventListener('pointerenter', () => {
          timer = setTimeout(() => {
            const { origin, pathname, search } = a
            if (document.hidden || origin !== location.origin || pathname === location.pathname ||
                search || pathname.startsWith('/api/') || pathname.startsWith('/parish-review') ||
                queued.has(pathname) || queued.size >= 2) return
            const hint = document.createElement('link')
            hint.rel = 'prefetch'
            hint.fetchPriority = 'low'
            hint.href = pathname
            document.head.append(hint)
            queued.add(pathname)
          }, 180)
        })
        a.addEventListener('pointerleave', () => clearTimeout(timer))
      }
    }
    const close = () => {
      nav.classList.remove('open')
      toggle.setAttribute('aria-expanded', 'false')
      nav.querySelectorAll('details').forEach((d) => (d.open = false))
    }
    toggle.addEventListener('click', () => {
      if (nav.classList.contains('open')) close()
      else {
        nav.classList.add('open')
        toggle.setAttribute('aria-expanded', 'true')
      }
    })
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.mast') || e.target.closest('a')) close()
    })
    nav.querySelectorAll('details').forEach((d) =>
      d.addEventListener('toggle', () => {
        if (d.open)
          nav.querySelectorAll('details').forEach((other) => {
            if (other !== d) other.open = false
          })
      }),
    )
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return
      const open = get('details[open]', nav)
      if (open) {
        open.open = false
        get('summary', open).focus()
      } else if (nav.classList.contains('open')) {
        close()
        toggle.focus()
      }
    })
    get('.mast').addEventListener('focusout', (e) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
    })
  }
  const controls = get('.controls')
  if (controls) {
    let n = 0
    const slides = [...document.querySelectorAll('.slide')]
    controls.hidden = false
    controls.querySelectorAll('button').forEach(
      (button, i) =>
        (button.onclick = () => {
          n = (n + (i ? 1 : -1) + slides.length) % slides.length
          slides.forEach((s, j) => {
            s.classList.toggle('active', j === n)
            s.setAttribute('aria-hidden', n !== j)
          })
          get('span', controls).textContent = slides[n].dataset.name
        }),
    )
  }
  const form = get('.inquiry form')
  if (form) {
    form.hidden = false
    const draft = get('.draft', form),
      message = get('textarea', draft),
      status = get('[role=status]', draft)
    const occasion = form.elements.namedItem('Event')
    if (occasion) {
      const details = form.elements.namedItem('Details')
      const fallback = details.placeholder
      const suggestions = [...document.querySelectorAll('[data-occasion]')]
      occasion.addEventListener('input', () => {
        const choice = suggestions.find(a => a.dataset.occasion === occasion.value)
        details.placeholder = choice?.dataset.hint || fallback
      })
      for (const a of suggestions) a.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        occasion.value = a.dataset.occasion
        occasion.dispatchEvent(new Event('input', { bubbles: true }))
        form.elements.namedItem('From').focus({ preventScroll: true })
      })
    }
    form.addEventListener('input', (event) => {
      if (draft.contains(event.target)) return
      draft.hidden = true
      message.value = ''
      get('a', draft).removeAttribute('href')
      status.textContent = ''
    })
    form.onsubmit = (e) => {
      e.preventDefault()
      message.value =
        'Hello St. George’s,\n\n' +
        (occasion ? '' : 'We’re interested in a wedding at St. George’s.\n\n') +
        [...new FormData(form)]
          .map(([key, val]) => {
            if (!occasion && key === 'Dates') return 'Preferred date: ' + val
            return val.trim() ? key + ': ' + val.trim() : ''
          })
          .filter(Boolean)
          .join('\n') +
        '\n\nCould you confirm availability and next steps? Thank you!'
      get('a', draft).href =
        'mailto:coordinator@stgeorge-nola.org?subject=' +
        encodeURIComponent(occasion ? 'Event inquiry · ' + occasion.value.trim() : form.dataset.subject) +
        '&body=' +
        encodeURIComponent(message.value)
      draft.hidden = false
      message.focus()
    }
    get('button', draft).onclick = async () => {
      try {
        await navigator.clipboard.writeText(message.value)
        status.textContent = 'Message copied.'
      } catch {
        message.select()
        status.textContent = 'Text selected. Choose Copy.'
      }
    }
  }
  const frame = get('.frame iframe')
  if (frame) {
    const buttons = document.querySelectorAll('[data-option]')
    buttons.forEach(
      (b) =>
        (b.onclick = () => {
          for (const el of buttons) el.setAttribute('aria-pressed', el === b)
          frame.src = get('.full').href = b.dataset.option
        }),
    )
    get('#mobile').onclick = (e) => {
      const small = frame.classList.toggle('mobile')
      e.currentTarget.setAttribute('aria-pressed', small)
    }
  }
})()
;(() => {
  const get = (id) => document.getElementById(id)
  const points = [...document.querySelectorAll('.point')]
  function choose(n) {
    points.forEach((b, i) => {
      b.setAttribute('aria-pressed', n === i)
      get('landmark' + i).open = n === i
    })
  }
  points.forEach((b, i) => {
    b.onclick = () => choose(i)
    get('landmark' + i).querySelector('summary').onclick = (e) => {
      e.preventDefault()
      choose(i)
    }
  })
})()
