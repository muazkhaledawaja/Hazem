import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FilmGrain from "@/components/FilmGrain";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Posts from "@/components/Posts";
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
    <>
      <FilmGrain />
      <Navbar />
      <main>
        <Hero />
        <Ticker groups={skillGroups} />
        <About content={about} />
        <Experience items={experience} />
        <Work videos={videos} />
        <Credentials items={projects} cv={cv} />
        <Skills groups={skillGroups} />
        <Posts posts={posts} />
      </main>
      <Footer contact={contact} />
    </>
  );
}
