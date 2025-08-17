
import { Sparkles } from "lucide-react";
import { Coffee, Code, Mountain, Linkedin, Github, Mail } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import profilepic from "./Images/pic.jpeg"

export default function About() {

  const funFacts = [
    { icon: Coffee, text: "☕ Addicted to coffee and dark mode", color: "text-amber-500" },
    { icon: Code, text: "📂 VS Code themes: because one is never enough", color: "text-green-500" },
    { icon: Mountain, text: "🌱 Learning something new every week (or trying to)", color: "text-blue-500" },
  ];

  const socialLinks = [
    { 
      icon: Linkedin, 
      href: "https://www.linkedin.com/in/manojkumarx127/", 
      color: "hover:text-blue-600" 
    },
    { 
      icon: Github, 
      href: "https://github.com/Man0jkumar10/", 
      color: "hover:text-gray-800 dark:hover:text-gray-300" 
    },
    {
    icon: Mail,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=manojkumarx127@gmail.com",
    color: "hover:text-red-500",
  },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Headder */}
          <header className="bg-white border-b border-gray-200 sticky top-0 z-50" data-testid="header">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Sparkles className="text-white text-lg" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900" data-testid="app-title">ContentCraft AI</h1>
                    <p className="text-xs text-gray-500">Repurpose content across all platforms</p>
                  </div>
                </div>

                <nav className="hidden md:flex items-center space-x-8">
                  <a href="/" className="text-gray-600 hover:text-primary transition-colors">Home</a>
                  <a href="/aboutus" className="text-gray-600 hover:text-primary transition-colors">About Me</a>
                </nav>

                <button className="md:hidden" data-testid="mobile-menu-button">
                  <i className="fas fa-bars text-gray-600"></i>
                </button>
              </div>
            </div>
          </header>


          <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="about-title">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-description-1">
              I'm a dedicated full-stack developer with a strong foundation in Java, JavaScript, SQL, and modern web technologies. 
              My journey began with simple curiosity a desire to understand how websites worked and has grown into a deep passion for 
              building efficient, user-focused digital solutions.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-description-2">
              I believe in vibe coding a focused, efficient way of working where I create in flow, write cleaner code, and 
              reduce unnecessary effort. It's not about rushing; it's about being intentional, minimizing clutter, and maximizing output.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-description-2">
              I also actively leverage AI tools to boost my productivity whether it’s automating repetitive tasks, debugging faster, 
              or generating design ideas. Using AI in my workflow helps me deliver high-quality results quicker without compromising creativity 
              or precision.
              </p>
            <Card className="bg-muted/30">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary" data-testid="fun-facts-title">
                  Fun Facts
                </h3>
                <ul className="space-y-2">
                  {funFacts.map((fact, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center text-muted-foreground"
                      data-testid={`fun-fact-${index}`}
                    >
                      {/* <fact.icon className={`${fact.color} mr-2 h-4 w-4`} /> */}
                      {fact.text}
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative inline-block">
              <img
                src={profilepic}
                alt="Alex Chen - Professional headshot"
                className="w-80 h-80 rounded-full shadow-2xl mx-auto object-cover"
                data-testid="profile-image"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-6 space-y-2"
            >
              <p className="text-muted-foreground" data-testid="location">
                Full-stack dev from Namma Bengaluru
              </p>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="icon"
                    asChild
                    className={`transition-colors duration-300 ${social.color}`}
                    data-testid={`social-link-${index}`}
                  >
                    <a href={social.href}>
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                  
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-2">
                📞 +91 7975810267
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
    {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white text-lg" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">ContentCraft AI</h3>
              </div>
              <p className="text-gray-600 max-w-md">
                Transform any content into engaging posts for all social media platforms. Save time, increase engagement, and grow your audience with AI-powered content repurposing.
              </p>
            </div>
            
            {/* <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div> */}
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">© 2025 Manojkumar B G. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="mailto:yourgmail@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fas fa-envelope"></i>
              </a>
              <a href="https://www.linkedin.com/in/manojkumarx127/" className="text-gray-400 hover:text-primary transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/Man0jkumar10/" className="text-gray-400 hover:text-primary transition-colors">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    
    </div>
  );
}
