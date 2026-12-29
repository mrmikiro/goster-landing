// Public landing adapter for the exact album art from Goster app main 797655d.
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import TamagosterArt from './src/components/TamagosterArt'
import TamagosterAvatarArt from './src/components/TamagosterAvatarArt'
import { DEFAULT_AVATAR, basicAvatarBody } from './src/lib/tamagosterCreator'
import sheet from './src/assets/tamagoster-stickers.png'
import type { Lineage } from './src/lib/tamagoster'

const lineages = new Set(['celestial','abisal','silvestre','cosmico','nacarado','helicoidal'])
function AlbumPortrait({host}: {host:HTMLElement}) {
  const stage = Number(host.dataset.stage || 4)
  const lineage = lineages.has(host.dataset.lineage || '') ? host.dataset.lineage as Lineage : null
  const basic = basicAvatarBody(stage)
  const [visible,setVisible] = useState(false)
  useEffect(() => {
    let intersecting = !('IntersectionObserver' in window)
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setVisible(intersecting && !document.hidden && !preference.matches)
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry])=>{intersecting=entry.isIntersecting;sync()}) : null
    observer?.observe(host)
    preference.addEventListener('change', sync)
    document.addEventListener('visibilitychange',sync)
    sync()
    return () => {observer?.disconnect();preference.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
  }, [host])
  useEffect(() => {host.dataset.enhanced='true';return ()=>{delete host.dataset.enhanced}}, [host])
  return <span className="album-portrait-inner" data-motion={visible?'on':'off'} aria-hidden="true">
    {basic ? <span className="tg-album-common"><TamagosterAvatarArt config={{...DEFAULT_AVATAR,body:basic}} followCursor={false} label={host.dataset.label || basic}/></span>
      : <TamagosterArt stage={stage} lineage={lineage} size="100%" eyesOnly followCursor={visible} motionPreview={visible} />}
  </span>
}
// Static images stay in the HTML as a no-script or failed-texture fallback.
const texture = new Image()
texture.onload = () => document.querySelectorAll<HTMLElement>('[data-album-portrait]').forEach((host,i)=>{
  const mount=host.querySelector<HTMLElement>('.album-mount')
  if(mount) createRoot(mount,{identifierPrefix:'landing-'+i+'-'}).render(<AlbumPortrait host={host}/>)
})
texture.src=sheet
