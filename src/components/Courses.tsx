import React, { useState } from 'react';
import CourseCard from './CourseCard';
import { Button } from '@/components/ui/button';
import accountingImage from '@/assets/course-accounting.jpg';
import businessImage from '@/assets/course-business.jpg';
import ictImage from '@/assets/course-ict.jpg';

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'accounting', label: 'Accounting' },
    { id: 'business', label: 'Business' },
    { id: 'ict', label: 'ICT' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Certified Public Accountant (CPA)',
      description: 'Comprehensive accounting program covering financial reporting, auditing, taxation, and business law. Perfect for aspiring professional accountants.',
      image: accountingImage,
      category: 'accounting',
      duration: '18 months',
      students: 120,
      level: 'Advanced',
      price: 'KSh 85,000'
    },
    {
      id: 2,
      title: 'Certified Investment & Financial Analyst (CIFA)',
      description: 'Specialized program in investment analysis, portfolio management, and financial planning for the dynamic financial services sector.',
      image: accountingImage,
      category: 'accounting',
      duration: '12 months',
      students: 85,
      level: 'Intermediate',
      price: 'KSh 75,000'
    },
    {
      id: 3,
      title: 'Certified Secretary (CS)',
      description: 'Corporate governance, company law, and secretarial practice training for aspiring company secretaries and governance professionals.',
      image: businessImage,
      category: 'business',
      duration: '15 months',
      students: 95,
      level: 'Advanced',
      price: 'KSh 80,000'
    },
    {
      id: 4,
      title: 'Diploma in Business Management',
      description: 'Fundamental business principles, management practices, and entrepreneurship skills for emerging business leaders.',
      image: businessImage,
      category: 'business',
      duration: '24 months',
      students: 150,
      level: 'Beginner',
      price: 'KSh 65,000'
    },
    {
      id: 5,
      title: 'Certified Information Communication Technologist (CICT)',
      description: 'Comprehensive ICT program covering system analysis, database management, networking, and emerging technologies.',
      image: ictImage,
      category: 'ict',
      duration: '18 months',
      students: 75,
      level: 'Intermediate',
      price: 'KSh 70,000'
    },
    {
      id: 6,
      title: 'Diploma in Information Technology',
      description: 'Foundation ICT skills including programming, web development, database management, and digital literacy.',
      image: ictImage,
      category: 'ict',
      duration: '12 months',
      students: 110,
      level: 'Beginner',
      price: 'KSh 55,000'
    }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section id="courses" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Our <span className="text-primary">Courses</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto mb-12">
            Choose from our comprehensive range of KASNEB-aligned programs designed to advance your career 
            and achieve professional certification.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className="px-6 py-2"
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCourses.map((course, index) => (
            <div 
              key={course.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CourseCard {...course} />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-success/10 rounded-2xl p-12">
          <h3 className="text-3xl font-heading font-semibold text-foreground mb-4">
            Can't Find the Right Course?
          </h3>
          <p className="text-lg text-muted-foreground font-body mb-8 max-w-2xl mx-auto">
            We offer customized training programs and flexible learning options. 
            Contact our admissions team to discuss your specific career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default">
              Talk to Admissions
            </Button>
            <Button size="lg" variant="outline">
              Download Course Catalog
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;