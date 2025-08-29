import { type BlogPost } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <Card className="transition-shadow hover:shadow-md" data-testid={`blog-card-${post.id}`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <span className="text-sm text-muted-foreground" data-testid="blog-date">
            {formatDate(post.date)}
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-foreground p-1"
            data-testid="button-bookmark"
          >
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-3" data-testid="blog-title">
          {post.title}
        </h3>
        <p className="text-muted-foreground mb-4 leading-relaxed" data-testid="blog-excerpt">
          {post.excerpt}
        </p>
        <Button 
          variant="link" 
          className="text-primary font-medium text-sm hover:underline p-0"
          data-testid="button-read-more"
        >
          Read full post
        </Button>
      </CardContent>
    </Card>
  );
}
