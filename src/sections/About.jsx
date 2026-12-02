import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Braces, GraduationCap, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { profile, journey, skills, experience } = portfolioData;
  const education = journey.find((item) => item.title.includes('Degree'));
  const currentRole = journey[journey.length - 1];

  return (
    <section id="about" className="about-editorial">
      <div className="about-layout">
        <aside className="about-sidebar">
          <p className="section-index">02 / PROFILE</p>
          <div className="about-id-card">
            <div className="id-card-top"><span>PERSONAL FILE</span><span>ANAS.R</span></div>
            <div className="id-monogram" aria-hidden="true">MA<span>R</span></div>
            <div className="id-card-bottom">
              <span>{profile.name}</span>
              <span>AI &amp; DATA SCIENCE</span>
            </div>
            <div className="id-card-corner" aria-hidden="true">+</div>
          </div>

          <div className="about-fact">
            <GraduationCap size={17} aria-hidden="true" />
            <div><span>EDUCATION</span><p>{education?.desc}</p></div>
          </div>
          <div className="about-fact">
            <Sparkles size={16} aria-hidden="true" />
            <div><span>INVOLVEMENT</span><p>{currentRole?.title}</p></div>
          </div>
        </aside>

        <div className="about-main">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-index">A LITTLE CONTEXT</p>
            <h2 className="about-heading">Curiosity into<br /><span>useful systems.</span></h2>
            <p className="about-lead">{profile.bio}</p>
            <p className="about-note">
              I enjoy working across the whole problem: understanding the workflow, shaping a clear interface,
              then exploring how software and AI can make it more useful.
            </p>

            <div className="about-capabilities">
              <div className="capabilities-heading">
                <Braces size={16} aria-hidden="true" />
                <span>AREAS I’M BUILDING IN</span>
              </div>
              <div className="capability-list">
                {skills.map((group) => (
                  <div className="capability-row" key={group.category}>
                    <span>{group.category}</span>
                    <div>
                      {group.items.map((skill) => <span className="capability-chip" key={skill}>{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a className="about-experience-link" href="#experience">
              Explore my experience <ArrowUpRight size={15} aria-hidden="true" />
              <span>{experience.length} entries</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
