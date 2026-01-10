import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    childAge: "",
    phone: "",
    email: "",
    program: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Inquiry Submitted Successfully!",
      description: "Our admissions team will contact you within 24 hours.",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
                Get in Touch
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Begin Your Child's <span className="text-secondary">Journey Today</span>
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Schedule a personalized campus tour or speak with our admissions team 
                to learn more about our programs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-3"
              >
                <div className="glass-card-elevated p-8 sm:p-10">
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                    Book a Campus Tour
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and our admissions team will reach out within 24 hours.
                  </p>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-16"
                    >
                      <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-sage-dark" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                        Thank You for Your Interest!
                      </h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Our admissions coordinator will contact you within 24 hours to schedule 
                        your personalized campus tour.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="parentName">Parent / Guardian Name *</Label>
                          <Input
                            id="parentName"
                            value={formData.parentName}
                            onChange={(e) => handleChange("parentName", e.target.value)}
                            placeholder="Enter your full name"
                            required
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Contact Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            placeholder="+91 98765 43210"
                            required
                            className="h-12"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="parent@email.com"
                            required
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="childAge">Child's Age *</Label>
                          <Select onValueChange={(value) => handleChange("childAge", value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Select age" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1.5-2">1.5 - 2 years</SelectItem>
                              <SelectItem value="2-2.5">2 - 2.5 years</SelectItem>
                              <SelectItem value="2.5-3">2.5 - 3 years</SelectItem>
                              <SelectItem value="3-3.5">3 - 3.5 years</SelectItem>
                              <SelectItem value="3.5-4">3.5 - 4 years</SelectItem>
                              <SelectItem value="4-4.5">4 - 4.5 years</SelectItem>
                              <SelectItem value="4.5-5">4.5 - 5 years</SelectItem>
                              <SelectItem value="5-5.5">5 - 5.5 years</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="program">Program of Interest</Label>
                        <Select onValueChange={(value) => handleChange("program", value)}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select a program" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="playgroup">Play Group (1.5 - 2.5 years)</SelectItem>
                            <SelectItem value="nursery">Nursery (2.5 - 3.5 years)</SelectItem>
                            <SelectItem value="juniorkg">Junior KG (3.5 - 4.5 years)</SelectItem>
                            <SelectItem value="seniorkg">Senior KG (4.5 - 5.5 years)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Additional Message (Optional)</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          placeholder="Any specific questions or concerns..."
                          rows={4}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 bg-accent text-accent-foreground hover:bg-gold-light font-semibold text-base btn-glow"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                            Submitting...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="w-5 h-5" />
                            Submit Inquiry
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-2 space-y-6"
              >
                {/* Contact Details */}
                <div className="glass-card p-8 space-y-6">
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Contact Information
                  </h3>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-sage/20 flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-sage-dark" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">Campus Address</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          123 Education Lane, Sector 15,<br />
                          Navi Mumbai, Maharashtra 400614
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">Phone</p>
                        <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                          +91 98765 43210
                        </a>
                        <br />
                        <a href="tel:+912227654321" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                          +91 22 2765 4321
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">Email</p>
                        <a href="mailto:admissions@littleexplorers.edu" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                          admissions@littleexplorers.edu
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary/30 flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-sage-dark" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">Office Hours</p>
                        <p className="text-muted-foreground text-sm">
                          Mon - Fri: 8:00 AM - 5:00 PM<br />
                          Saturday: 9:00 AM - 1:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="glass-card p-4 h-[300px] overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d73.05!3d19.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAyJzI0LjAiTiA3M8KwMDMnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: "0.75rem" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Little Explorers Academy Location"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
