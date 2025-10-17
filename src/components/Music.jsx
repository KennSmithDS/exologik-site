import './Section.css'

export default function Music() {
  return (
    <section className="section">
      <h2>Listen</h2>
      <p>Tap into the frequencies via SoundCloud:</p>
      <div className="embed">
        <iframe 
        style={{ height: '500px' }}
        title="Exologik Live Sets"
        width="100%" 
        height="500" 
        scrolling="yes" 
        frameBorder="no" 
        allow="autoplay" 
        src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A1925162471&color=%23a8709c&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true">
        </iframe>
      </div>
    </section>
  )
}
