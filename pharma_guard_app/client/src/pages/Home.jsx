import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Bell, Calendar, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import heroImage from '@/assets/hero-medicine.jpg';
import features from '../data/features';
import { motion } from 'framer-motion';

const iconMap = {
  Bell: <Bell className="h-6 w-6" />, 
  Calendar: <Calendar className="h-6 w-6" />,
  ShoppingCart: <ShoppingCart className="h-6 w-6" />,
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

export default function Home() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img src={heroImage} alt="Medicine and healthcare" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-primary opacity-80" />
        <div className="relative z-10 flex flex-col justify-center px-12 text-primary-foreground">
          <div className="flex items-center space-x-3 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Pill className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-bold">MediCare</h1>
          </div>

          <h2 className="text-4xl font-bold mb-4">Never Miss Your Medication</h2>
          <p className="text-lg opacity-90 max-w-md mb-6">
            Track your medicines, set reminders, and order refills all in one place. Your health companion is here.
          </p>

          <div className="flex gap-3">
            <Link to="/signup"><Button className="bg-white text-primary-foreground">Get Started</Button></Link>
            <Link to="/about"><Button variant="ghost" className="text-white/90">Learn more</Button></Link>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-hero">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <motion.div initial="hidden" animate="show" variants={container} className="space-y-4">
              <motion.div variants={item}>
                <Card className="shadow-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
                          <Pill className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">MediCare</CardTitle>
                          <CardDescription className="text-sm">Your medicines, reminders and refills — all in one.</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Keep track of prescriptions, set daily reminders, and order refills quickly. Built with convenience and safety in mind.
                    </p>

                    <div className="flex gap-3">
                      <Link to="/signup"><Button className="w-full">Create account</Button></Link>
                      <Link to="/login"><Button variant="ghost" className="w-full">Sign in</Button></Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div className="grid gap-4" variants={item}>
                {features.map((f) => (
                  <motion.div key={f.id} variants={item}>
                    <Card className="shadow-sm">
                      <CardContent className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted/40 text-muted-foreground">
                          {iconMap[f.icon]}
                        </div>
                        <div>
                          <h3 className="font-semibold">{f.title}</h3>
                          <p className="text-sm text-muted-foreground">{f.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Optional right column content can go here */}
            <div className="hidden lg:block" />
          </div>

          <div className="mt-8 flex items-center justify-center text-xs text-muted-foreground gap-6">
            <span>HIPAA aware</span>
            <span>•</span>
            <span>Secure storage</span>
            <span>•</span>
            <span>24/7 reminders</span>
          </div>
        </div>
      </div>
    </div>
  );
}
