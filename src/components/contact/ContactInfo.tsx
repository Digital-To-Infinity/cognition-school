import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactInfo = () => {
    return (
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
                                CHS Plot 24, Goodwill Paradise, Opp.- Gharkul Society, Gharkul, Sector - 15, Kharghar, Navi Mumbai, Maharashtra - 410210
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                            <Phone className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                            <p className="font-semibold text-foreground mb-1">Phone</p>
                            <a href="tel:+917710081204" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                                +91 77100 81204
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <Mail className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-semibold text-foreground mb-1">Email</p>
                            <a href="mailto:cognitionschool.kharghar@gmail.com" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                                cognitionschool.kharghar@gmail.com
                            </a>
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
                    title="Cognition School Location"
                />
            </div>
        </motion.div>
    );
};

export default ContactInfo;
