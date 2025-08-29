import { useQuery } from "@tanstack/react-query";
import { type BlogPost } from "@shared/schema";
import BlogCard from "@/components/blog-card";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

export default function Home() {
  const { data: blogPosts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-red-600">Failed to load blog posts. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8" data-testid="page-title">Home</h1>
      
      {/* Quick action cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-2 text-foreground">Get started</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Read our getting started guide to get the most out of your Capitalanand subscription.
            </p>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </CardContent>
        </Card>
        
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-2 text-foreground">Community</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Join the conversation on our exclusive community on Slack for Capitalanand Premium subscribers.
            </p>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </CardContent>
        </Card>
        
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-2 text-foreground">Visit website</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Keep up with our latest content on our website.
            </p>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </CardContent>
        </Card>
      </div>

      {/* Latest Posts */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Latest Posts</h2>
        
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-24 mb-3"></div>
                  <div className="h-6 bg-muted rounded w-3/4 mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-6" data-testid="blog-posts-list">
            {blogPosts?.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
