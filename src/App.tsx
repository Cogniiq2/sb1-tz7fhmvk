import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Timeline } from '@/components/ui/timeline';
import { Hero } from '@/components/ui/hero';
import { Footer } from '@/components/ui/footer';
import { 
  Bot, 
  Globe, 
  Phone, 
  Share2, 
  Zap, 
  Settings, 
  Clock, 
  DollarSign,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  Shield,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const servicesData = [
    {
      title: "AI Chatbots",
      content: (
        <div className="space-y-6">
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Intelligent conversational AI that handles customer inquiries 24/7, processes leads, and provides instant support across all channels.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-lg backdrop-blur-sm border border-blue-200 dark:border-blue-800">
              <Bot className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Smart Customer Support</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Resolve 80% of inquiries instantly with intelligent responses</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-lg backdrop-blur-sm border border-green-200 dark:border-green-800">
              <Users className="w-8 h-8 text-green-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Lead Generation</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Qualify prospects and capture leads while you sleep</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "AI Websites",
      content: (
        <div className="space-y-6">
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Dynamic websites that adapt to each visitor, personalizing content and optimizing conversions through intelligent user behavior analysis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-lg backdrop-blur-sm border border-purple-200 dark:border-purple-800">
              <Globe className="w-8 h-8 text-purple-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Dynamic Personalization</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Content adapts to visitor preferences and behavior patterns</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-lg backdrop-blur-sm border border-orange-200 dark:border-orange-800">
              <TrendingUp className="w-8 h-8 text-orange-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Conversion Optimization</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">AI-driven A/B testing increases conversion rates by 40%</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "AI Phone Callers",
      content: (
        <div className="space-y-6">
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Natural-sounding voice AI that handles inbound calls, books appointments, and conducts outbound sales campaigns with human-like conversation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 p-6 rounded-lg backdrop-blur-sm border border-cyan-200 dark:border-cyan-800">
              <Phone className="w-8 h-8 text-cyan-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Appointment Booking</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Seamlessly schedule meetings and manage calendars</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 p-6 rounded-lg backdrop-blur-sm border border-red-200 dark:border-red-800">
              <Shield className="w-8 h-8 text-red-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Sales Outreach</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Conduct warm outbound calls with intelligent scripting</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Social Media AI",
      content: (
        <div className="space-y-6">
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Complete social media automation with AI-generated content, optimal posting schedules, and intelligent audience engagement across all platforms.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-6 rounded-lg backdrop-blur-sm border border-pink-200 dark:border-pink-800">
              <Share2 className="w-8 h-8 text-pink-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Content Generation</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">AI creates engaging posts tailored to your brand voice</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 p-6 rounded-lg backdrop-blur-sm border border-indigo-200 dark:border-indigo-800">
              <Clock className="w-8 h-8 text-indigo-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Smart Scheduling</h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">Posts at optimal times for maximum engagement</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const benefits = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Efficiency",
      description: "Automate repetitive tasks and streamline your operations with intelligent AI solutions."
    },
    {
      icon: <Settings className="w-8 h-8 text-green-600" />,
      title: "Customization",
      description: "Every AI solution is trained on your specific business data and tailored to your needs."
    },
    {
      icon: <Clock className="w-8 h-8 text-purple-600" />,
      title: "24/7 Availability",
      description: "Your AI workforce never sleeps, providing continuous support and engagement."
    },
    {
      icon: <DollarSign className="w-8 h-8 text-orange-600" />,
      title: "Cost Savings",
      description: "Scale your operations without proportional increases in staffing costs."
    }
  ];

  const caseStudies = [
    {
      company: "TechStart Inc.",
      result: "300% increase in lead generation",
      description: "Our AI chatbot transformed their customer acquisition process, qualifying leads 24/7 and booking meetings automatically.",
      metric: "300%",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      company: "RetailMax",
      result: "50% reduction in support costs",
      description: "AI customer service handles 80% of inquiries instantly, freeing up human agents for complex issues.",
      metric: "50%",
      image: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      company: "ServicePro",
      result: "45% boost in appointment bookings",
      description: "AI phone system handles scheduling around the clock, never missing a potential customer call.",
      metric: "45%",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$499",
      period: "month",
      description: "Perfect for small businesses getting started with AI",
      features: [
        "AI Chatbot (basic support)",
        "Starter AI Website (up to 5 pages)",
        "Basic Social Media Scheduling",
        "Email Support",
        "Setup & Training Included"
      ],
      popular: false
    },
    {
      name: "Growth",
      price: "$999",
      period: "month",
      description: "Most popular choice for growing businesses",
      features: [
        "Advanced AI Chatbot (sales + support + lead gen)",
        "Full AI Website (dynamic personalization)",
        "AI Phone Caller (inbound + appointment booking)",
        "Social Media Automation with AI content",
        "Priority Support",
        "Advanced Analytics Dashboard"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Tailored solutions for enterprise organizations",
      features: [
        "Fully customized AI Chatbot with proprietary data",
        "Enterprise AI Website with integrations",
        "Outbound + Inbound AI Phone Caller",
        "Complete Social Media AI team",
        "Dedicated Account Manager",
        "24/7 Premium Support",
        "Custom Integrations & API Access"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      {/* Hero Section */}
      <Hero />

      {/* Services Timeline Section */}
      <section className="bg-white dark:bg-neutral-900">
        <Timeline data={servicesData} />
      </section>

      {/* Why Choose Cogniiq */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-white dark:from-neutral-900 dark:to-neutral-800">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Why Choose Cogniiq?
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              We combine cutting-edge AI technology with deep business understanding to deliver solutions that actually work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-white to-gray-100 dark:from-neutral-700 dark:to-neutral-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {benefit.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-neutral-600 dark:text-neutral-400 text-center leading-relaxed">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 bg-white dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              See how our AI solutions have transformed businesses across industries.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full overflow-hidden bg-gradient-to-br from-white to-gray-50 dark:from-neutral-800 dark:to-neutral-900 border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={study.image} 
                      alt={study.company}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="text-3xl font-bold">{study.metric}</div>
                      <div className="text-sm opacity-90">improvement</div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                      {study.company}
                    </CardTitle>
                    <CardDescription className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {study.result}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {study.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-neutral-900 dark:to-neutral-800">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Choose Your AI Package
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Flexible pricing plans designed to scale with your business growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                <Card className={`h-full ${plan.popular ? 'border-2 border-blue-500 shadow-2xl scale-105' : 'border-0 shadow-lg'} bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 rounded-2xl`}>
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                      {plan.name}
                    </CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                        {plan.price}
                      </span>
                      <span className="text-neutral-600 dark:text-neutral-400">
                        /{plan.period}
                      </span>
                    </div>
                    <CardDescription className="text-neutral-600 dark:text-neutral-400">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-neutral-700 dark:text-neutral-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardHeader className="pt-0">
                    <Button 
                      className={`w-full ${plan.popular 
                        ? 'bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white' 
                        : 'bg-white border-2 border-neutral-200 hover:border-blue-500 text-neutral-900'
                      } py-6 text-lg rounded-full transition-all duration-300 transform hover:scale-105`}
                    >
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-green-500">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to automate your business with Intelligence + Innovation?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses already transforming their operations with our AI solutions.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 font-semibold">
            Schedule a Demo
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </section>

      {/* Footer with Dark Mode Toggle */}
      <Footer />
    </div>
  );
}

export default App;