import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoofDivider from './components/RoofDivider';
import Services from './components/Services';
import StatsStrip from './components/StatsStrip';
import About from './components/About';
import Projects from './components/Projects';
import Foundation from './components/Foundation';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
	return (
		<div className="font-sans antialiased bg-white text-gray-900 overflow-x-hidden">
			<Navbar />
			<Hero />

			{/* Hero → Services: dark to light */}
			<RoofDivider fromColor="#0a1628" toColor="#f5f4f2" />
			<Services />

			{/* Services → Stats: light to dark */}
			<RoofDivider fromColor="#f5f4f2" toColor="#0f1f35" flip />
			<StatsStrip />

			{/* Stats → About: dark to white */}
			<RoofDivider fromColor="#0f1f35" toColor="#ffffff" />
			<About />

			{/* About → Projects: white to light gray */}
			<RoofDivider fromColor="#ffffff" toColor="#f5f4f2" flip />
			<Projects />

			{/* Projects → Foundation: gray to dark */}
			<RoofDivider fromColor="#f5f4f2" toColor="#0f1f35" />
			<Foundation />

			{/* Foundation → Testimonials: dark to white */}
			<RoofDivider fromColor="#0f1f35" toColor="#ffffff" />
			<Testimonials />

			{/* Testimonials → Contact: white to dark */}
			<RoofDivider fromColor="#ffffff" toColor="#0f1f35" flip />
			<Contact />

			{/* Contact → Footer: slightly darker */}
			<RoofDivider fromColor="#0f1f35" toColor="#070f1c" />
			<Footer />
		</div>
	);
}
