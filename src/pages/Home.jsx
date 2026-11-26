import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Workflow from '../components/Workflow'
import StudyAbroad from '../components/StudyAbroad'
import WhyChoose from '../components/WhyChoose'
import CoreValues from '../components/CoreValues'
import Clients from '../components/Clients'
import Forms from '../components/Forms'
import usePageMeta from '../hooks/usePageMeta'

function Home() {
    usePageMeta(
        'Al Mahasin LLC | The Art of Excellence | PRO, HR & Study Abroad',
        'Al Mahasin LLC - The Art of Excellence. Premier consultancy across UAE & India providing one-stop PRO Services, HR & Manpower Solutions, and Overseas Education guidance.'
    )

    return (
        <>
            <Hero />
            <About />
            <Services />
            <Workflow />
            <StudyAbroad />
            <WhyChoose tone="white" />
            <CoreValues tone="dark" />
            <Clients />
            <Forms />
        </>
    )
}

export default Home
