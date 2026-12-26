import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import ProfileCard from '../components/ProfileCard'
import CircularGallery from '../components/CircularGallery'
import Footer from './Footer'
import Squares from '../components/Backgrounds/Squares/Squares'

const alumniImages = [
    { image: '/Alumini/alay.webp', text: 'Alay' },
    { image: '/Alumini/chinmay.webp', text: 'Chinmay' },
    { image: '/Alumini/jaival.webp', text: 'Jaival' },
    { image: '/Alumini/kajal.webp', text: 'Kajal' },
    { image: '/Alumini/khushi-patel.webp', text: 'Khushi Patel' },
    { image: '/Alumini/khushi-shah.webp', text: 'Khushi Shah' },
    { image: '/Alumini/lakshin.webp', text: 'Lakshin' },
    { image: '/Alumini/tanisha.webp', text: 'Tanisha' },
    { image: '/Alumini/vartika.webp', text: 'Vartika' },
    { image: '/Alumini/vrushank.webp', text: 'Vrushank' },
];

const objectivesData = [
    {
        id: "01",
        title: "EVENT MANAGEMENT",
        desc: "Mastering execution through high-impact technical workshops, seminars, and flagship fests that teach real-world leadership.",
        tags: ["Workshops", "Hackathons", "Flagship Fests"]
    },
    {
        id: "02",
        title: "TECHNICAL SHOWCASE",
        desc: "A launchpad for builders—turning student research papers and hardware/software prototypes into tangible demos.",
        tags: ["Prototypes", "Research", "Live Demos"]
    },
    {
        id: "03",
        title: "LEADERSHIP LAB",
        desc: "Forging tomorrow’s tech leads by giving students real ownership of teams, budgets, and branch-wide initiatives.",
        tags: ["Ownership", "Mentorship", "Execution"]
    },
    {
        id: "04",
        title: "COLLABORATION",
        desc: "Fostering a culture across IEEE societies where teamwork, peer learning, and shared growth power every project.",
        tags: ["Cross-Society", "Peer Learning", "Community"]
    }
];

const ObjectivesBlueprint = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeObj = objectivesData[activeIndex];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Interactive Index Rows */}
            <div className="lg:col-span-5 flex flex-col border-b border-white/20">
                {objectivesData.map((obj, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <button
                            key={obj.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => setActiveIndex(index)}
                            className={`w-full text-left flex items-center justify-between gap-4 px-4 py-5 md:py-6 border-t border-white/20 border-l-[3px] transition-all duration-200 cursor-pointer ${
                                isActive
                                    ? 'bg-[#5eb8ff]/10 border-l-[#5eb8ff]'
                                    : 'bg-transparent border-l-transparent hover:bg-white/[0.03]'
                            }`}
                        >
                            <span className="flex items-center gap-4 md:gap-5 min-w-0">
                                <span className="font-mono text-sm md:text-base text-brand-blue flex-shrink-0">
                                    {obj.id}
                                </span>
                                <span className={`text-lg sm:text-2xl font-black uppercase tracking-tight transition-colors duration-200 ${
                                    isActive ? 'text-brand-blue' : 'text-white'
                                }`}>
                                    {obj.title}
                                </span>
                            </span>
                            <span className="font-mono text-xs uppercase tracking-widest text-brand-blue flex-shrink-0">
                                {isActive ? 'ACTIVE →' : 'VIEW'}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Right: Pinned Brutalist Detail Stage */}
            <div className="lg:col-span-7 relative bg-[#111] border-2 border-white shadow-[10px_10px_0px_#5eb8ff] p-7 sm:p-10 flex flex-col justify-between min-h-[290px] overflow-hidden">
                <div className="absolute right-5 -top-3 text-[6.5rem] sm:text-[8rem] font-black text-[#5eb8ff]/[0.08] leading-none pointer-events-none select-none">
                    {activeObj.id}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeObj.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 flex flex-col justify-between h-full gap-8"
                    >
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue mb-2">
                                OBJECTIVE {activeObj.id}
                            </p>
                            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4">
                                {activeObj.title}
                            </h3>
                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl">
                                {activeObj.desc}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {activeObj.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-[#5eb8ff]/45 bg-[#5eb8ff]/10 text-brand-blue"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

const About = () => {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const yHero = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

    return (
        <div ref={containerRef} className="relative min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-[#5eb8ff] selection:text-black">

            {/* FIXED BACKGROUND */}
            <div className="fixed inset-0 z-0">
                <Squares
                    direction="diagonal"
                    speed={0.15}
                    borderColor="#333"
                    squareSize={50}
                    hoverFillColor="#222"
                />
            </div>

            <div className="relative z-10 max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 pt-32 md:pt-32 pb-0">

                {/* HERO SECTION */}
                <div className="relative mb-8 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        style={{ y: yHero }}
                        className="relative z-10"
                    >
                        <h1 className="text-[18vw] md:text-[14vw] leading-[0.8] font-black tracking-tighter text-white mix-blend-difference">
                            IEEE
                        </h1>
                        <h1 className="text-[18vw] md:text-[14vw] leading-[0.8] font-black tracking-tighter text-brand-blue ml-[10vw] md:ml-32">
                            SBNU
                        </h1>
                    </motion.div>

                    <div className="mt-12 md:mt-24 border-t border-white/20 pt-8 flex flex-col md:flex-row gap-8 justify-between items-start">
                        <div className="max-w-2xl">
                            <p className="text-xl md:text-3xl font-light text-white leading-tight mb-4 md:mb-6">
                                The Student Branch of <span className="text-brand-blue font-bold">Nirma University</span>.
                                Est. 2000.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 md:gap-12 text-right w-fit ml-auto md:w-auto">
                            <div>
                                <h3 className="text-3xl md:text-4xl font-black text-white">{new Date().getFullYear() - 2000}<span className="text-brand-blue/80">+</span></h3>
                                <p className="text-xs font-mono text-gray-500 uppercase">Years</p>
                            </div>
                            <div>
                                <h3 className="text-3xl md:text-4xl font-black text-white">4<span className="text-brand-blue/80">+</span></h3>
                                <p className="text-xs font-mono text-gray-500 uppercase">Depts</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* UNIQUE OBJECTIVES */}
                <div className="pt-8 md:pt-12 pb-12 md:pb-32 relative">
                    <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <h2 className="text-5xl md:text-8xl font-black text-white leading-none">
                            OUR <br /> <span className="blue-text">OBJECTIVES</span>
                        </h2>
                    </div>

                    <ObjectivesBlueprint />
                </div>

                {/* FACULTY SECTION */}
                <div className="full-bleed py-12 md:py-32 border-t border-white/10 bg-[#050505] relative">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#5eb8ff]/5 to-transparent pointer-events-none"></div>
                    <div className="full-bleed-content">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-10">
                            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                                <div className="w-full max-w-[320px] md:max-w-[420px]">
                                    <ProfileCard
                                        name="MANISHA SHAH"
                                        title="FACULTY ADVISOR"
                                        handle="manishashah"
                                        status="MENTOR"
                                        contactText="Connect"
                                        avatarUrl="/manisha-shah-card.webp"
                                        miniAvatarUrl="/manisha-shah.webp"
                                        showUserInfo
                                        enableTilt={true}
                                        behindGlowEnabled={true}
                                        behindGlowColor="rgba(94,184,255,0.3)"
                                        onContactClick={() => window.open('https://www.linkedin.com/in/manisha-shah-22b94617/', '_blank')}
                                        innerGradient="linear-gradient(135deg, #111 0%, #000 100%)"
                                    />
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2 text-center lg:text-left">
                                <div className="inline-block px-3 py-1 border border-brand-blue/30 rounded-full mb-6">
                                    <p className="text-brand-blue/80 font-mono text-xs tracking-widest uppercase">Leadership</p>
                                </div>
                                <h2 className="text-4xl md:text-7xl font-black text-white mb-6 leading-none">
                                    DR. MANISHA <br /><span className="blue-text">SHAH</span>
                                </h2>
                                <p className="text-base md:text-xl text-gray-300 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
                                    "Senior Member, IEEE. Since 2000, she has been the cornerstone of our chapter, guiding students towards technical excellence and professional integrity."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ALUMNI CAROUSEL */}
                <div className="full-bleed py-16 md:py-20 border-t border-white/10 relative overflow-hidden">
                    <div className="full-bleed-content mb-12 text-center">
                        <h2 className="text-4xl md:text-7xl font-black text-white mb-2">
                            OUR <span className="text-brand-blue">ALUMNI</span>
                        </h2>
                    </div>

                    <div className="w-full h-[500px] md:h-[600px] relative">
                        <CircularGallery
                            items={alumniImages}
                            bend={0}
                            textColor="#ffffff"
                            borderRadius={0.05}
                            autoScroll={true}
                            scrollSpeed={0.5}
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default About
