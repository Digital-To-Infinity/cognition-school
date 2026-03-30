import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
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

        // Validate program field as it's required now
        if (!formData.program) {
            toast({
                title: "Error",
                description: "Please select a program of interest.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        toast({
            title: "Inquiry Submitted Successfully!",
            description: "Our admissions team will contact you within 24 hours.",
        });

        // Show success message for 5 seconds then reset
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                parentName: "",
                childAge: "",
                phone: "",
                email: "",
                program: "",
                message: "",
            });
        }, 5000);
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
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
                        exit={{ opacity: 0, scale: 0.9 }}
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
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleChange("email", e.target.value)}
                                    placeholder="parent@email.com"
                                    className="h-12"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="childAge">Child's Age</Label>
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
                            <Label htmlFor="program">Program of Interest *</Label>
                            <Select onValueChange={(value) => handleChange("program", value)} required>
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
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                id="message"
                                value={formData.message}
                                onChange={(e) => handleChange("message", e.target.value)}
                                placeholder="Any specific questions or concerns..."
                                rows={4}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-14 bg-[#F7941E] text-white rounded-md font-semibold text-lg btn-glow animate-glow-pulse flex items-center justify-center"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white border-t-[#F7941E] rounded-full animate-spin" />
                                    Submitting...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Send className="w-5 h-5" />
                                    Submit Inquiry
                                </span>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </motion.div>
    );
};

export default ContactForm;
