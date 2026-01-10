import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Award, Quote } from "lucide-react";
import principalImage from "@/assets/principal.jpg";
import director1Image from "@/assets/director-1.jpg";
import director2Image from "@/assets/director-2.jpg";

const leadership = [
  {
    name: "Dr. Priya Sharma",
    role: "Founder & Principal",
    image: principalImage,
    qualifications: [
      "Ph.D. in Early Childhood Education, SNDT University",
      "M.A. in Child Psychology, Tata Institute",
      "Montessori Certification, AMI London",
    ],
    bio: "With over 20 years of experience in early childhood education, Dr. Sharma founded Little Explorers Academy with a vision to transform preschool education in India.",
  },
  {
    name: "Mr. Rajesh Mehta",
    role: "Director of Operations",
    image: director1Image,
    qualifications: [
      "MBA in Education Management, IIM Ahmedabad",
      "B.Ed., Mumbai University",
      "Six Sigma Certified Professional",
    ],
    bio: "Rajesh brings 15 years of operational excellence to ensure our academy runs with precision while maintaining the warmth of a nurturing environment.",
  },
  {
    name: "Mrs. Anita Desai",
    role: "Academic Director",
    image: director2Image,
    qualifications: [
      "M.Ed. in Curriculum Development, Delhi University",
      "Cambridge International Diploma in Teaching",
      "Reggio Emilia Approach Certified",
    ],
    bio: "Anita leads our curriculum development, ensuring our programs reflect the latest research in early childhood pedagogy.",
  },
];

const Management = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-primary">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                Leadership Team
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Guided by <span className="text-secondary">Experience & Vision</span>
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Our leadership team brings together decades of expertise in education, 
                child psychology, and operational excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Founder's Vision */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card-elevated p-10 sm:p-16 max-w-4xl mx-auto relative"
            >
              <Quote className="absolute top-8 left-8 w-12 h-12 text-sage/30" />
              
              <div className="text-center mb-10">
                <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                  Founder's Message
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                  A Letter from Our Founder
                </h2>
              </div>

              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
                <p>
                  Dear Parents,
                </p>
                <p>
                  When I founded Little Explorers Academy in 2009, I had a singular vision: to create 
                  a learning environment where every child could discover their unique potential while 
                  feeling completely safe and loved.
                </p>
                <p>
                  As a mother and an educator, I understand the profound trust you place in us when 
                  you entrust your child to our care. This responsibility shapes every decision we 
                  make – from the teachers we hire to the curriculum we design, from the meals we 
                  serve to the security protocols we implement.
                </p>
                <p>
                  At Little Explorers, we don't just prepare children for school; we prepare them 
                  for life. Our holistic approach ensures that while your child develops cognitive 
                  skills, they also grow emotionally, socially, and physically. We believe that 
                  kindness is as important as knowledge, and creativity is as valuable as calculation.
                </p>
                <p>
                  I invite you to visit our campus, meet our passionate team, and experience the 
                  Little Explorers difference firsthand. Together, let's give your child the 
                  exceptional start they deserve.
                </p>
                <p className="mt-8">
                  With warmth and dedication,
                </p>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <img
                  src={principalImage}
                  alt="Dr. Priya Sharma"
                  className="w-20 h-20 rounded-full object-cover border-4 border-sage/30"
                />
                <div>
                  <p className="font-heading font-bold text-foreground text-lg">Dr. Priya Sharma</p>
                  <p className="text-muted-foreground">Founder & Principal</p>
                  <p className="font-signature text-2xl text-primary mt-2 italic">Priya Sharma</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Leadership Profiles */}
        <section className="section-padding bg-sand-warm">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                Meet Our Team
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Executive Leadership
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our leaders bring together diverse expertise to create an exceptional 
                early learning experience.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {leadership.map((leader, index) => (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card-elevated overflow-hidden program-card"
                >
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading text-xl font-bold text-primary-foreground">
                        {leader.name}
                      </h3>
                      <p className="text-secondary font-medium">{leader.role}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {leader.bio}
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <GraduationCap className="w-5 h-5 text-accent" />
                        <span className="text-sm font-semibold text-foreground">Qualifications</span>
                      </div>
                      {leader.qualifications.map((qual, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Award className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                          {qual}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Accreditations */}
        <section className="section-padding bg-primary">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                Recognized Excellence
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-12">
                Our Accreditations & Affiliations
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  "CBSE Affiliated",
                  "NAEYC Standards",
                  "ISO 9001:2015",
                  "Green Campus Certified",
                ].map((accreditation, index) => (
                  <motion.div
                    key={accreditation}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl p-8 flex items-center justify-center"
                  >
                    <p className="font-heading font-bold text-primary-foreground text-center">
                      {accreditation}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Management;
