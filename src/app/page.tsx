import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CvSection from "@/components/CvSection";
import Showreel from "@/components/Showreel";
import Work from "@/components/Work";
import Posts from "@/components/Posts";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  getAbout,
  getContact,
  getCv,
  getExperience,
  getPosts,
  getProjects,
  getSkillGroups,
  getVideos,
} from "@/lib/data";

export default async function Home() {
  const [projects, experience, videos, skillGroups, about, contact, cv, posts] = await Promise.all([
    getProjects(),
    getExperience(),
    getVideos(),
    getSkillGroups(),
    getAbout(),
    getContact(),
    getCv(),
    getPosts(),
  ]);

  return (
    <main>
      <Navbar />
      <Hero />
      <About content={about} />
      <Skills groups={skillGroups} />
      <Experience items={experience} />
      <CvSection cv={cv} />
      <Showreel videos={videos} />
      <Work projects={projects} />
      <Posts posts={posts} />
      <Contact content={contact} />
      <Footer />
    </main>
  );
}
