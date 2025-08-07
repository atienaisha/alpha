import React from 'react';
import { Button } from '@/components/ui/button';
import { Clock, Users, Award } from 'lucide-react';

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  students: number;
  level: string;
  price: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  description,
  image,
  duration,
  students,
  level,
  price
}) => {
  return (
    <div className="card-gradient rounded-[16px] p-6 shadow-amti hover-lift transition-amti group">
      {/* Course Image */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-heading font-semibold">
          {price}
        </div>
      </div>

      {/* Course Info */}
      <div className="space-y-3">
        <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground font-body line-clamp-3">
          {description}
        </p>

        {/* Course Details */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{students}+ students</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="h-4 w-4" />
            <span>{level}</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full mt-4" variant="default">
          Explore Course
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;