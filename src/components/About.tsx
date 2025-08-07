import React from 'react';
import { Button } from '@/components/ui/button';
import { Target, Users, Trophy, BookOpen } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence in Education',
      description: 'We maintain the highest standards in KASNEB-aligned training, ensuring our students excel in their professional examinations.'
    },
    {
      icon: Users,
      title: 'Student-Centered Approach',
      description: 'Every student receives personalized attention and support to achieve their career goals and professional aspirations.'
    },
    {
      icon: Trophy,
      title: 'Proven Success Record',
      description: 'Our graduates consistently achieve high pass rates and go on to build successful careers in their chosen fields.'
    },
    {
      icon: BookOpen,
      title: 'Industry-Relevant Curriculum',
      description: 'Our programs are constantly updated to reflect current industry practices and emerging professional trends.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            About <span className="text-primary">AMTI</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Empowering the next generation of professionals through excellence in education, 
            innovation in teaching, and unwavering commitment to student success.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-heading font-semibold text-foreground">
              Our Story & Mission
            </h3>
            <p className="text-muted-foreground font-body text-lg leading-relaxed">
              Founded with a vision to bridge the gap between academic learning and professional excellence, 
              Alpha Management Training Institute has been at the forefront of quality education for over five years.
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed">
              We specialize in KASNEB-aligned programs, offering comprehensive training that prepares students 
              not just for examinations, but for successful careers in accounting, business management, and ICT.
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed">
              Our commitment extends beyond the classroom—we nurture confident, competent professionals 
              who are ready to make meaningful contributions to their industries and communities.
            </p>
            <Button size="lg" className="mt-6">
              Learn More About Our Programs
            </Button>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-primary/10 to-success/10 rounded-2xl p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary mb-2">500+</div>
                  <div className="text-muted-foreground font-body">Successful Graduates</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary mb-2">95%</div>
                  <div className="text-muted-foreground font-body">Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground font-body">Course Programs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary mb-2">5+</div>
                  <div className="text-muted-foreground font-body">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-3xl font-heading font-semibold text-foreground mb-4">
              Our Core Values
            </h3>
            <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
              These principles guide everything we do and shape the experience of every student who joins our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index} 
                  className="text-center space-y-4 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mx-auto">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-heading font-semibold text-foreground">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground font-body">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;