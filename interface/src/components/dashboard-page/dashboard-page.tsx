import './dashboard-page.css'
import { SiTypescript, SiReact, SiPython, SiGo, SiDocker, SiPostgresql } from "react-icons/si";
import {Tag} from "primereact/tag";
import '../../assets/color.css';

const DashboardPage = () => {
  const introduction: string = `
    Hi i'm Tom Stromer.
    In the summer of 2025, I completed my computer science studies at OST Rapperswil,
    after having previously finished my Electronics Engineering apprenticeship (EFZ)
    with vocational baccalaureate. I am particularly fascinated by the development
    of software that not only works, but also remains understandable, testable,
    and sustainably extensible.
    
    Away from the screen, I like to stay active, whether hiking,
    or strength training. I also find a balance in music, especially at the piano,
    where I recharge my energy and find new inspiration.
  `;

  return(
    <div className={'dashboard-page'}>
      <div className='introduction'>
        <img className={'personal-image'} src={'/tom_foto.jpg'} alt={'Tom'}></img>
        <p className={'introduction-text'}>{introduction}</p>
      </div>

      <div className="skills">
        {/* Frontend */}
        <div className="tech-category">
          <span className={'tech-heading'}>Languages</span>
          <div className="tech-tags">
            <div className="tech-label">
              <SiTypescript />
              <span>TypeScript</span>
            </div>
            <div className="tech-label">
              <SiGo />
              <span>Go</span>
            </div>
            <div className="tech-label">
              <SiPython />
              <span>Python</span>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="tech-category">
          <span className={'tech-heading'}>Frameworks</span>
          <div className="tech-tags">
            <div className="tech-label">
              <SiReact />
              <span>React</span>
            </div>
          </div>
        </div>

        {/* DevOps / Tools */}
        <div className="tech-category">
          <span className={'tech-heading'}>Tools & DevOps</span>
          <div className="tech-tags">
            <div className="tech-label">
              <SiDocker />
              <span>Docker</span>
            </div>
            <div className="tech-label">
              <SiPostgresql />
              <span>PostgreSQL</span>
            </div>
          </div>
        </div>
      </div>
    </div>




  )
}
export default DashboardPage;
