import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Programs from './components/Programs';
import Pricing from './components/Pricing';
import Events from './components/Events';
import VisitBooking from './components/VisitBooking';
import ContactFooter from './components/ContactFooter';

export default function AppLayout() {
      return (
            <main>
                  <Hero />
                  <Manifesto />
                  <Programs />
                  <Pricing />
                  <Events />
                  <VisitBooking />
                  <ContactFooter />
            </main>
      );
}
