import { useEffect, useState } from 'react'
import { useBrand } from '../config/BrandContext'
import './intro.css'

// Plays once per page load or refresh, not when moving between pages.
let played = false

// Logo first, then the website opens out from it in a growing circle.
export default function IntroScreen({ children }) {
  const { name, slogan, headerLogo, loaded } = useBrand()
  const [done, setDone] = useState(played)

  function finish() {
    played = true
    setDone(true)
  }

  // Safety net: never leave a visitor stuck on the opening screen.
  useEffect(() => {
    if (done) return
    const timer = setTimeout(finish, 6000)
    return () => clearTimeout(timer)
  }, [done])

  const playing = !done
  return (
    <>
      {playing && (
        <div className="intro" aria-hidden="true">
          {loaded && <>
            {headerLogo && <img className="intro-logo" src={headerLogo} alt="" />}
            <p className="intro-name">{name}</p>
            {slogan && <p className="intro-slogan">{slogan}</p>}
            <span className="intro-bar"><i /></span>
          </>}
        </div>
      )}
      <div className={playing ? `intro-site${loaded ? ' reveal' : ''}` : undefined} inert={playing}
        onAnimationEnd={(e) => e.target === e.currentTarget && finish()}>
        {children}
      </div>
      {playing && loaded && <span className="intro-ring" aria-hidden="true" />}
    </>
  )
}
