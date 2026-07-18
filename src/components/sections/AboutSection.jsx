import { about, personalInfo } from '../../data'
import './AboutSection.css'

function AboutSection() {
  return (
    <section className="about-section" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>

      <p className="about-section__intro">{about.introduction}</p>

      <div className="about-section__grid">
        <div>
          <h3>Professional Summary</h3>
          <p>{personalInfo.professionalTagline}</p>
        </div>

        <div>
          <h3>Current Focus</h3>
          <ul>
            {about.currentFocus.map((focus) => (
              <li key={focus}>{focus}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="about-section__grid about-section__grid--compact">
        <div>
          <h3>Linux</h3>
          <p>{about.interests[0]}</p>
        </div>

        <div>
          <h3>Chess</h3>
          <p>{about.interests[1]}</p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
