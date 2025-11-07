"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Award, Calendar, Crown, Flag, Handshake, Star, Trophy, Users, Twitter, Linkedin, Globe } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="medium"
      sizing="small"
      background="grid"
      cardStyle="solid-bordered"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="solid"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          logoSrc="https://pixabay.com/get/gc75f51fb7d5b153572bd65831d4b22d3a7d82504daf50baf9e814365f45326a9b6357b637cefed6cd0a7f6a5db7a52c7fcd7438fbdd6d8aeb005c1429f129f0a_1280.jpg"
          logoAlt="Barcelona FC Logo"
          brandName="Barcelona FC"
          button={{
            text: "Join Club",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="More Than a Club"
          description="Experience the passion, tradition and excellence of FC Barcelona. Join our legendary football family and be part of history."
          tag="Mes que un club"
          tagIcon={Crown}
          buttons={[
            {
              text: "Join Barcelona",
              href: "contact"
            },
            {
              text: "Learn More",
              href: "about"
            }
          ]}
          imageSrc="https://pixabay.com/get/g8e35b5b80f2f35bdec5ebaf9e01eb9f8029e097857938419a7260469d1f4256f5b06ee19c9e39e2c211cf9ab2797afe567e60edbe30e169123e5a8b5ad6c2ea2_1280.jpg"
          imageAlt="Barcelona FC Camp Nou Stadium"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Our Legacy"
          description={[
            "Founded in 1899, FC Barcelona has become more than just a football club. We are a symbol of Catalonian identity, sporting excellence, and community spirit.",
            "Our commitment to developing talent, promoting beautiful football, and serving our community has made us one of the most successful and beloved clubs in the world."
          ]}
          buttons={[
            {
              text: "Our History",
              href: "about"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Excellence in Every Program"
          description="Discover our world-class training programs designed to develop champions on and off the field"
          tag="Programs"
          tagIcon={Trophy}
          features={[
            {
              title: "Youth Academy",
              description: "World-renowned La Masia academy developing the next generation of football stars with technical excellence and Barcelona philosophy",
              imageSrc: "https://pixabay.com/get/ge2acc3632e73b1444e39557b15c806902a292139d8a1ab8d4a13930b085d03d4006bf69a763daf16aed3dea69bd2df8d2fe3dbcfe9d021a506210245e6d0e3e0_1280.jpg",
              imageAlt: "Youth football training"
            },
            {
              title: "Professional Training",
              description: "Elite coaching programs using cutting-edge methods and technology to maximize player potential and performance",
              imageSrc: "https://pixabay.com/get/g634885a62ac7f1df3a453cd9dc68e2ea7623054451bcb51aa05c9d489fb27f2d5aa0e656ca9d69750597e5a86c685d5ba6e1d9fa2a337db73dd155ef1420b894_1280.jpg",
              imageAlt: "Professional coaching"
            },
            {
              title: "Fitness Programs",
              description: "Comprehensive fitness and conditioning programs designed to enhance athletic performance and prevent injuries",
              imageSrc: "https://pixabay.com/get/g4223f91f18dc91472cfae1035fae3d4d9d68b0643e448196156cd7946227744cc2fe6e97e4b879d1331fd15bca59722f47627e28f6b07c623d958e33e9092247_1280.jpg",
              imageAlt: "Football fitness training"
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardOne
          title="Our Achievements"
          description="Numbers that showcase our incredible success and global impact"
          tag="Statistics"
          tagIcon={Award}
          metrics={[
            {
              id: "1",
              value: "26",
              title: "La Liga Titles",
              description: "Most successful club in Spanish football history",
              icon: Trophy
            },
            {
              id: "2",
              value: "5",
              title: "Champions League",
              description: "European glory and continental dominance",
              icon: Star
            },
            {
              id: "3",
              value: "400M+",
              title: "Global Fans",
              description: "Worldwide community of devoted supporters",
              icon: Users
            },
            {
              id: "4",
              value: "123",
              title: "Years History",
              description: "Rich tradition and legendary heritage",
              icon: Calendar
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Meet Our Leaders"
          description="The passionate individuals who guide Barcelona FC to continued excellence"
          tag="Leadership"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Carlos Rodriguez",
              role: "Head Coach",
              description: "Former Barcelona player with 15 years of coaching experience, specializing in youth development and tactical innovation.",
              imageSrc: "https://pixabay.com/get/ga2f4653a2d63c4c1faa35dcfabb2423e8db1ec5cee4ffa97fc2f17c949e6d8f79186d72bdf3340bd36bf8302924859becd6a5b22230e6e4d5cf731b6ca568b56_1280.jpg",
              imageAlt: "Carlos Rodriguez portrait",
              socialLinks: [
                {
                  icon: Twitter,
                  url: "https://twitter.com/carloscoach"
                },
                {
                  icon: Linkedin,
                  url: "https://linkedin.com/in/carlosrodriguez"
                }
              ]
            },
            {
              id: "2",
              name: "Maria Santos",
              role: "Sports Director",
              description: "International sports management expert with a passion for developing world-class football programs and player pathways.",
              imageSrc: "https://pixabay.com/get/g9cd16d1b47888276a78f0e819df0f01dc00155b491243410e803a7eff5e41952dc670f3a65ce38361fa350cdb9d2b96db13b084782e3cd40715dd40bb8cf7c9f_1280.jpg",
              imageAlt: "Maria Santos portrait",
              socialLinks: [
                {
                  icon: Twitter,
                  url: "https://twitter.com/mariasports"
                },
                {
                  icon: Linkedin,
                  url: "https://linkedin.com/in/mariasantos"
                }
              ]
            },
            {
              id: "3",
              name: "Joan Martinez",
              role: "Academy Director",
              description: "La Masia alumnus dedicated to nurturing young talent and maintaining Barcelona's philosophy of beautiful, possession-based football.",
              imageSrc: "https://pixabay.com/get/g659733aa966b4d46ee856be58f925c95d9185821c6e77d3b75645536f9ccbed1603a677e07e16d0875ec416fade8bdb776126a8e6e262f4c7a2b0e3a7e77e2d1_1280.jpg",
              imageAlt: "Joan Martinez portrait",
              socialLinks: [
                {
                  icon: Twitter,
                  url: "https://twitter.com/joanacademy"
                },
                {
                  icon: Globe,
                  url: "https://barcelonayouth.com"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Global Partners"
          description="Join the network of prestigious brands and sponsors who support Barcelona FC"
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            "https://pixabay.com/get/g7d88596bdf3b4bc06d1d9a49879b98c873407763e8bd50285d55e8e5c9773290fe6b1c63dea2d5962052de65f90f28a1e559aea47f7da238469a700ac20f84df_1280.jpg",
            "https://pixabay.com/get/gaa4bdfa58b023017d0a3a45efe95a389521bb78a805da0c7226bffbbe432a59ac77850df8306cb2924d4f3bb84bdeb150d5a8d2560ecd7c42d8ec9bb913d9509_1280.jpg",
            "https://pixabay.com/get/g7de38515b6df7a371ed1b3ec7d3c123109f29b074d59252f4e78f3ad42da404b41822c1dce2e9a7e50810be28ce3ee31aad573d0ef33e9d767156c2595ab6a7c_1280.jpg",
            "https://pixabay.com/get/g3557d92d7a44fb3e33d4826307d0735f7fc9322fe8248186aeb6958b5aa101c9ee17ce7c289442aae29727c016746048f486ceb4489efef404a90693d1090ae8_1280.jpg",
            "https://pixabay.com/get/g0e7780b1fa2d308e5fcf9dbbeb79f5a7cf9921a98a163cd2e13cc0097138095805e40083a377c2aa8f2d12d79edd6359367a82753b760e6c9005cd05c332b984_1280.jpg",
            "https://pixabay.com/get/gc3a22b0d5e964289eaf2e8c36a26660a75654673cac0095fde6515950bf6891a31b4764c96d6c278336c63957c6582c064e326343ec3ae86b1ffd2dd1535518f_1280.jpg",
            "https://pixabay.com/get/g10afa0fe894c7ba34cd4dc22b4256c0be46259f49146b13121770f0e74c1d0acddf083f1203d1117f2a6b7042334d16ce6626bc22e452c9c292d96bbc9d59e24_1280.jpg"
          ]}
          speed={35}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Join Us"
          title="Become Part of Barcelona"
          description="Ready to join the most successful football club in history? Get in touch with us to learn about membership, training programs, and opportunities."
          tagIcon={Flag}
          inputPlaceholder="Enter your email"
          buttonText="Join Barcelona"
          termsText="By joining Barcelona FC, you agree to our terms and become part of our global football family."
          imageSrc="https://pixabay.com/get/gf4d446d32c032262b46517116709a1106a23a1e0a237ac64ab85252da9b0899279a4638b40707f0db7b9044d363dbaf55fb6269451bb3065b22c58471a7f4f99_1280.jpg"
          imageAlt="Barcelona FC facilities"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoSrc="https://pixabay.com/get/gc75f51fb7d5b153572bd65831d4b22d3a7d82504daf50baf9e814365f45326a9b6357b637cefed6cd0a7f6a5db7a52c7fcd7438fbdd6d8aeb005c1429f129f0a_1280.jpg"
          logoText="Barcelona FC"
          columns={[
            {
              title: "Club",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "History",
                  href: "history"
                },
                {
                  label: "News",
                  href: "news"
                }
              ]
            },
            {
              title: "Programs",
              items: [
                {
                  label: "Youth Academy",
                  href: "academy"
                },
                {
                  label: "Training",
                  href: "training"
                },
                {
                  label: "Coaching",
                  href: "coaching"
                }
              ]
            },
            {
              title: "Membership",
              items: [
                {
                  label: "Join Club",
                  href: "contact"
                },
                {
                  label: "Season Tickets",
                  href: "tickets"
                },
                {
                  label: "Benefits",
                  href: "benefits"
                }
              ]
            },
            {
              title: "Support",
              items: [
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "FAQs",
                  href: "faq"
                },
                {
                  label: "Help",
                  href: "help"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Twitter,
              href: "https://twitter.com/fcbarcelona",
              ariaLabel: "Barcelona FC Twitter"
            },
            {
              icon: Linkedin,
              href: "https://instagram.com/fcbarcelona",
              ariaLabel: "Barcelona FC Instagram"
            },
            {
              icon: Globe,
              href: "https://facebook.com/fcbarcelona",
              ariaLabel: "Barcelona FC Facebook"
            },
            {
              icon: Globe,
              href: "https://youtube.com/fcbarcelona",
              ariaLabel: "Barcelona FC YouTube"
            }
          ]}
          copyrightText="© 2025 FC Barcelona. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}