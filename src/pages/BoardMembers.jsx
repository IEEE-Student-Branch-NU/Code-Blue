import React from 'react';
import { Linkedin } from 'lucide-react';
import Footer from './Footer';
import Squares from '../components/Backgrounds/Squares/Squares';

const boardMembers = [
    {
        id: 1,
        name: "Tanay Vora",
        role: "Chairperson",
        image: "/Board/Tanay Vora.webp",
        imagePosition: "center",
        description: "Leading the core executive committee with a focus on strategic growth and innovation.",
        socials: {
            linkedin: "https://www.linkedin.com/in/tanay-vora-04543a288"
        }
    },
    {
        id: 2,
        name: "Srishti Asrani",
        role: "Vice Chairperson",
        image: "/Board/Srishti Asrani.webp",
        imagePosition: "center",
        description: "Assisting the Chairperson in strategic operations and organizational development.",
        socials: {
            linkedin: "https://www.linkedin.com/in/srishti-asrani-75aab1375"
        }
    },
    {
        id: 3,
        name: "Aayushi Dave",
        role: "General Secretary",
        image: "/Board/Aayushi Dave.webp",
        description: "Coordinating branch administration, documentation, and cross-functional communication.",
        socials: {
            linkedin: "https://www.linkedin.com/in/aayushi-dave-6338023a3"
        }
    },
    {
        id: 4,
        name: "Dhatri Purohit",
        role: "Joint Secretary",
        image: "/Board/Dhatri Purohit.webp",
        description: "Supporting the General Secretary in administrative tasks and branch operations.",
        socials: {
            linkedin: "https://www.linkedin.com/in/dhatri-purohit-46a44b308"
        }
    },
    {
        id: 5,
        name: "Nakshi Shah",
        role: "Treasurer",
        image: "/Board/Nakshi Shah.webp",
        imagePosition: "center",
        description: "Managing financial records and ensuring fiscal accountability for the organization.",
        socials: {
            linkedin: "https://www.linkedin.com/in/nakshi-shah"
        }
    },
    {
        id: 6,
        name: "Manas Rakholia",
        role: "Joint Treasurer",
        image: "/Board/Manas Rakholia.webp",
        imagePosition: "center",
        description: "Assisting the Treasurer in financial planning and budget management.",
        socials: {
            linkedin: "https://www.linkedin.com/in/manasrakholia7/"
        }
    }
];

const excomMembers = [
    {
        id: 7,
        name: "Vansh Shah",
        role: "Technical Head",
        image: "/Board/Vansh Shah.webp",
        imagePosition: "center",
        description: "Leading the technical strategy and overseeing the development of core infrastructure.",
        socials: {
            linkedin: "https://www.linkedin.com/in/vanshshah37/"
        }
    },
    {
        id: 8,
        name: "Khushi Ahir",
        role: "Technical Head",
        image: "/Board/Khushi Ahir.webp",
        imagePosition: "center",
        description: "Driving technical workshops, engineering initiatives, and project excellence.",
        socials: {
            linkedin: "https://www.linkedin.com/in/khushi-a-a7473a376"
        }
    },
    {
        id: 9,
        name: "Hiya Shah",
        role: "Technical Head",
        image: "/Board/Hiya Shah.webp",
        description: "Managing technical teams and implementing scalable technology solutions.",
        socials: {
            linkedin: "https://www.linkedin.com/in/hiya-shah-1b7509377"
        }
    },
    {
        id: 10,
        name: "Devanshi Panchal",
        role: "Marketing Head",
        image: "/Board/Devanshi Panchal.webp",
        description: "Leading outreach campaigns and expanding the branch's visibility across campus.",
        socials: {
            linkedin: "https://www.linkedin.com/in/devanshi-panchal-88251a207/"
        }
    },
    {
        id: 11,
        name: "Kavya Gohil",
        role: "Marketing Head",
        image: "/Board/Kavya Gohil.webp",
        description: "Driving promotional strategy and community engagement for branch events.",
        socials: {
            linkedin: "https://www.linkedin.com/in/kavya-gohil-00b93138b"
        }
    },
    {
        id: 12,
        name: "Tirth Desai",
        role: "Sponsorship Head",
        image: "/Board/Tirth Desai.webp",
        imagePosition: "center",
        description: "Building industry partnerships and securing sponsorships for flagship events.",
        socials: {
            linkedin: "https://www.linkedin.com/in/tirth-desai-2560273aa"
        }
    },
    {
        id: 13,
        name: "Dhyey Garala",
        role: "Sponsorship Head",
        image: "/Board/Dhyey Garala.webp",
        imagePosition: "center",
        description: "Coordinating corporate collaborations and managing sponsorship workflows.",
        socials: {
            linkedin: "https://www.linkedin.com/in/dhyey-garala-112404323"
        }
    },
    {
        id: 14,
        name: "Jinal Patel",
        role: "Creative Head",
        image: "/Board/Jinal Patel.webp",
        imagePosition: "center",
        description: "Shaping the visual identity and driving creative excellence across all platforms.",
        socials: {
            linkedin: "https://www.linkedin.com/in/jinal-patel-8b63783b8"
        }
    },
    {
        id: 15,
        name: "Kavya Patel",
        role: "Creative Head",
        image: "/Board/Kavya Patel.webp",
        imagePosition: "center",
        description: "Leading design innovation and ensuring brand consistency in every visual asset.",
        socials: {
            linkedin: "https://www.linkedin.com/in/kavya-patel-97a218438"
        }
    },
    {
        id: 16,
        name: "Som Patel",
        role: "Social Media Head",
        image: "/Board/Som Patel.webp",
        imagePosition: "center",
        description: "Leading social media strategy and enhancing the organization's digital presence.",
        socials: {
            linkedin: "https://www.linkedin.com/in/som-patel-9039383a6"
        }
    },
    {
        id: 17,
        name: "Pal Shikariya",
        role: "Social Media Head",
        image: "/Board/Pal Shikariya.webp",
        imagePosition: "center",
        description: "Coordinating social media campaigns and engaging with our student community.",
        socials: {
            linkedin: "https://www.linkedin.com/in/pal-shikariya-7620bb2b5"
        }
    },
    {
        id: 18,
        name: "Priyal Goel",
        role: "Content Head",
        image: "/Board/Priyal Goel.webp",
        imagePosition: "center",
        description: "Overseeing content strategy and ensuring editorial clarity across publications.",
        socials: {
            linkedin: "https://www.linkedin.com/in/priyal-goel-4956a2327"
        }
    },
    {
        id: 19,
        name: "Bansari Parikh",
        role: "Content Head",
        image: "/Board/Bansari Parikh.webp",
        description: "Crafting compelling narratives and delivering high-quality content for events.",
        socials: {
            linkedin: "https://www.linkedin.com/in/bansari-parikh-97b2701ba"
        }
    },
    {
        id: 20,
        name: "Tarsh Mehta",
        role: "Photography & Visual Head",
        image: "/Board/Tarsh Mehta.webp",
        imagePosition: "center",
        description: "Capturing key moments and leading visual storytelling across all branch events.",
        socials: {
            linkedin: "https://www.linkedin.com/in/tarsh-mehta-9b92a8314"
        }
    },
    {
        id: 21,
        name: "Prince Patel",
        role: "Publication Officer",
        image: "/Board/Prince Patel.webp",
        description: "Managing official branch publications, reports, and technical newsletters.",
        socials: {
            linkedin: "https://www.linkedin.com/in/prince-patel-bab032383"
        }
    },
    {
        id: 22,
        name: "Dhruvi Thakkar",
        role: "IEEE SB Officer",
        image: "/Board/Dhruvi Thakkar.webp",
        imagePosition: "center",
        description: "Supporting IEEE Student Branch governance, compliance, and member coordination.",
        socials: {
            linkedin: "https://www.linkedin.com/in/dhruvi-thakkar-522220316"
        }
    }
];

const MemberCard = ({ member }) => {
    const nameParts = member.name.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');
    const initials = nameParts.map(p => p[0]).join('').slice(0, 2).toUpperCase();

    return (
        <div className="brutalist-card group">
            <div className="brutalist-card-inner">
                {/* Image Section */}
                <div className="brutalist-img-container">
                    {member.image ? (
                        <img
                            src={member.image}
                            alt={member.name}
                            className="brutalist-img"
                            style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#111] text-[#5eb8ff] text-5xl font-black tracking-tighter select-none">
                            {initials}
                        </div>
                    )}
                    <div className="brutalist-img-overlay"></div>
                </div>

                {/* Content Section */}
                <div className="brutalist-content">
                    <div className="brutalist-header">
                        <h3 className="brutalist-name">
                            <span className="first-name">{firstName}</span>
                            <span className="last-name">{lastName}</span>
                        </h3>
                        <div className="brutalist-role-container">
                            <p className="brutalist-role">{member.role}</p>
                        </div>
                    </div>

                    <div className="brutalist-desc-container">
                        <p className="brutalist-desc">{member.description}</p>
                    </div>

                    <div className="brutalist-footer">
                        {member.socials?.linkedin && (
                            <a
                                href={member.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="brutalist-social-link"
                            >
                                <Linkedin size={20} />
                                <span>LinkedIn</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const SectionHeader = ({ title }) => (
    <div className="brutalist-section-header">
        <h2 className="brutalist-section-title">{title}</h2>
        <div className="brutalist-section-line"></div>
    </div>
);

const BoardMembers = () => {
    const chairs = boardMembers.slice(0, 2);
    const secretaries = boardMembers.slice(2, 4);
    const treasurers = boardMembers.slice(4, 6);

    const technicalHeads = excomMembers.slice(0, 3);
    const marketingHeads = excomMembers.slice(3, 5);
    const sponsorshipHeads = excomMembers.slice(5, 7);
    const creativeHeads = excomMembers.slice(7, 9);
    const socialMediaHeads = excomMembers.slice(9, 11);
    const contentHeads = excomMembers.slice(11, 13);
    const photographyHeads = excomMembers.slice(13, 14);
    const administrativeOfficers = excomMembers.slice(14, 16);

    return (
        <div className="brutalist-page">
            <style>{`
                .brutalist-page {
                    min-height: 100vh;
                    background-color: #000;
                    color: #fff;
                    font-family: 'Inter', sans-serif;
                    position: relative;
                }

                .brutalist-container {
                    padding: clamp(5rem, 6rem, 6rem) 4vw 0 4vw;
                    position: relative;
                    z-index: 10;
                }

                .brutalist-hero {
                    width: 100%;
                    margin: 0 0 5rem 0;
                    text-align: left;
                }

                .brutalist-hero-tag {
                    color: #5eb8ff;
                    font-size: clamp(0.7rem, 1vw, 1vw);
                    font-weight: 900;
                    text-transform: uppercase;
                    letter-spacing: 0.4em;
                    margin-bottom: 1.5rem;
                    display: block;
                    white-space: nowrap;
                }

                .brutalist-hero-title {
                    font-size: clamp(3rem, 8vw, 8rem);
                    font-weight: 950;
                    line-height: 0.9;
                    text-transform: uppercase;
                    letter-spacing: -0.04em;
                    margin-bottom: 2.5rem;
                }

                .brutalist-hero-title span.accent {
                    color: #5eb8ff;
                }

                .brutalist-hero-title span.stagger {
                    display: block;
                    margin-left: 10vw;
                }

                @media (min-width: 768px) {
                    .brutalist-hero-title span.stagger {
                        margin-left: 9vw;
                    }
                }

                .brutalist-hero-desc {
                    font-size: clamp(1rem, 1.5vw, 1.5rem);
                    color: #aaa;
                    max-width: 650px;
                    font-weight: 600;
                    line-height: 1.4;
                    text-transform: uppercase;
                }

                .brutalist-section-header {
                    max-width: 1200px;
                    margin: 0 auto 2.5rem auto;
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }

                .brutalist-section-title {
                    font-size: clamp(1.2rem, 2vw, 2vw);
                    font-weight: 900;
                    text-transform: uppercase;
                    letter-spacing: 0.2em;
                    color: #5eb8ff;
                    white-space: nowrap;
                }

                .brutalist-section-line {
                    height: 2px;
                    flex-grow: 1;
                    background: #222;
                }

                .brutalist-grid {
                    max-width: 1200px;
                    margin: 0 auto 4.5rem auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 2.5rem;
                    justify-content: center;
                    justify-items: center;
                }

                .brutalist-card {
                    position: relative;
                    background: #000;
                    border: 2px solid #fff;
                    box-shadow: 10px 10px 0px #5eb8ff;
                    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    width: 100%;
                    max-width: 400px;
                }

                .brutalist-card:hover {
                    transform: translate(-4px, -4px);
                    box-shadow: 14px 14px 0px #5eb8ff;
                    border-color: #5eb8ff;
                }

                .brutalist-card-inner {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }

                .brutalist-img-container {
                    position: relative;
                    height: 380px;
                    overflow: hidden;
                    border-bottom: 2px solid #222;
                    background: #111;
                }

                .brutalist-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: top center;
                    filter: grayscale(100%) contrast(1.1);
                    transition: all 0.4s ease;
                }

                .brutalist-card:hover .brutalist-img {
                    filter: grayscale(0%) contrast(1);
                    scale: 1.05;
                }

                .brutalist-content {
                    padding: 1.15rem 1.4rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .brutalist-name {
                    font-size: 1.75rem;
                    font-weight: 900;
                    text-transform: uppercase;
                    line-height: 1.05;
                    margin-bottom: 0.35rem;
                    display: flex;
                    flex-direction: column;
                }

                .brutalist-name .first-name {
                    color: #fff;
                }

                .brutalist-name .last-name {
                    color: #5eb8ff;
                }

                .brutalist-role-container {
                    min-height: 1.4rem;
                    display: flex;
                    align-items: flex-start;
                    overflow: hidden;
                }

                .brutalist-role {
                    font-size: 0.8rem;
                    font-weight: 800;
                    color: #5eb8ff;
                    text-transform: uppercase;
                    letter-spacing: 0.15em;
                    line-height: 1.2;
                }

                .brutalist-desc-container {
                    max-height: 4.2rem;
                    overflow: hidden;
                }

                .brutalist-desc {
                    font-size: 0.95rem;
                    color: #aaa;
                    font-weight: 600;
                    line-height: 1.5;
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .brutalist-footer {
                    margin-top: auto;
                }

                .brutalist-social-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.9rem;
                    padding: 0.55rem 1rem;
                    background: #111;
                    border: 2px solid #fff;
                    box-shadow: 4px 4px 0px #5eb8ff;
                    color: #fff;
                    font-size: 0.9rem;
                    font-weight: 700;
                    text-decoration: none;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                .brutalist-social-link:hover {
                    transform: translate(-3px, -3px);
                    box-shadow: 8px 8px 0px #5eb8ff;
                    border-color: #5eb8ff;
                }

                .brutalist-social-link svg {
                    color: #5eb8ff;
                }

                @media (max-width: 768px) {
                    .brutalist-container {
                        padding: 8rem 4vw 2rem 4vw;
                    }

                    .brutalist-grid {
                        grid-template-columns: 1fr;
                        gap: 2.5rem;
                    }

                    .brutalist-hero {
                        margin-bottom: 3.5rem;
                    }

                    .brutalist-hero-title span.stagger {
                        margin-left: 10vw;
                    }

                    .brutalist-img-container {
                        height: 350px;
                    }

                    .brutalist-card {
                        margin: 0 auto;
                    }
                }
            `}</style>

            {/* Background */}
            <div className="fixed inset-0 z-0">
                <Squares
                    direction="diagonal"
                    speed={0.15}
                    borderColor="#333"
                    squareSize={50}
                    hoverFillColor="#222"
                />
            </div>

            <div className="brutalist-container relative z-10">
                <div className="brutalist-hero">
                    <span className="brutalist-hero-tag">/// MANAGEMENT BOARD</span>
                    <h1 className="brutalist-hero-title">
                        The <span className="accent">Board</span> <br />
                        <span className="stagger">Members</span>
                    </h1>
                    <p className="brutalist-hero-desc">
                        Visionary leaders driving Code-Blue forward with expertise, dedication, and a passion for technology.
                    </p>
                </div>

                <SectionHeader title="The Chairs" />
                <div className="brutalist-grid">
                    {chairs.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Secretaries" />
                <div className="brutalist-grid">
                    {secretaries.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Treasurers" />
                <div className="brutalist-grid">
                    {treasurers.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Technical" />
                <div className="brutalist-grid">
                    {technicalHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Marketing" />
                <div className="brutalist-grid">
                    {marketingHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Sponsorship" />
                <div className="brutalist-grid">
                    {sponsorshipHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Creative" />
                <div className="brutalist-grid">
                    {creativeHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Social Media" />
                <div className="brutalist-grid">
                    {socialMediaHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Content" />
                <div className="brutalist-grid">
                    {contentHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Photography & Visual" />
                <div className="brutalist-grid">
                    {photographyHeads.map(member => <MemberCard key={member.id} member={member} />)}
                </div>

                <SectionHeader title="Administrative" />
                <div className="brutalist-grid">
                    {administrativeOfficers.map(member => <MemberCard key={member.id} member={member} />)}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default BoardMembers;
