import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Quote, Star, Play } from 'lucide-react';

const Testimonials = () => {
  const [viewMode, setViewMode] = useState<'text' | 'video'>('text');

  const textTestimonials = [
    {
      id: 1,
      name: 'Sarah Njeri',
      role: 'Senior Accountant at KCB Bank',
      course: 'CPA Graduate',
      content: 'AMTI provided me with not just theoretical knowledge, but practical skills that I use daily in my career. The instructors were industry experts who made complex concepts easy to understand.',
      rating: 5,
      image: '/api/placeholder/80/80'
    },
    {
      id: 2,
      name: 'David Mwangi',
      role: 'IT Manager at Safaricom',
      course: 'CICT Graduate',
      content: 'The CICT program at AMTI was comprehensive and current with industry trends. I landed my dream job within three months of graduation, thanks to the practical skills I gained.',
      rating: 5,
      image: '/api/placeholder/80/80'
    },
    {
      id: 3,
      name: 'Grace Akinyi',
      role: 'Business Development Manager',
      course: 'Diploma in Business Management',
      content: 'The business management program gave me the confidence and skills to advance my career. The real-world case studies and project-based learning were invaluable.',
      rating: 5,
      image: '/api/placeholder/80/80'
    }
  ];

  const videoTestimonials = [
    {
      id: 1,
      name: 'John Kimani',
      role: 'Financial Controller',
      course: 'CPA Graduate',
      thumbnail: '/api/placeholder/400/225',
      videoUrl: '#'
    },
    {
      id: 2,
      name: 'Mary Wanjiku',
      role: 'Company Secretary',
      course: 'CS Graduate',
      thumbnail: '/api/placeholder/400/225',
      videoUrl: '#'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            What Our <span className="text-primary">Graduates</span> Say
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto mb-12">
            Hear from our successful graduates who have transformed their careers through 
            our comprehensive training programs.
          </p>

          {/* Toggle Buttons */}
          <div className="flex justify-center gap-4 mb-12">
            <Button
              variant={viewMode === 'text' ? "default" : "outline"}
              onClick={() => setViewMode('text')}
              className="px-8"
            >
              Written Testimonials
            </Button>
            <Button
              variant={viewMode === 'video' ? "default" : "outline"}
              onClick={() => setViewMode('video')}
              className="px-8"
            >
              Video Stories
            </Button>
          </div>
        </div>

        {/* Text Testimonials */}
        {viewMode === 'text' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {textTestimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className="card-gradient rounded-2xl p-8 shadow-amti hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-primary" />
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-success text-success" />
                    ))}
                  </div>
                </div>
                
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary font-medium">{testimonial.course}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Testimonials */}
        {viewMode === 'video' && (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {videoTestimonials.map((video, index) => (
              <div 
                key={video.id}
                className="relative group cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-amti-lg">
                  <img 
                    src={video.thumbnail} 
                    alt={`${video.name} testimonial`}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/30 transition-colors">
                      <Play className="h-8 w-8 text-white ml-1" />
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 text-center">
                  <h4 className="font-heading font-semibold text-foreground text-lg">
                    {video.name}
                  </h4>
                  <p className="text-muted-foreground">{video.role}</p>
                  <p className="text-primary font-medium text-sm">{video.course}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-success/10 rounded-2xl p-12">
            <h3 className="text-3xl font-heading font-semibold text-foreground mb-4">
              Ready to Start Your Success Story?
            </h3>
            <p className="text-lg text-muted-foreground font-body mb-8 max-w-2xl mx-auto">
              Join hundreds of professionals who have transformed their careers with AMTI. 
              Your success story starts here.
            </p>
            <Button size="lg" className="px-12">
              Start Your Journey
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;