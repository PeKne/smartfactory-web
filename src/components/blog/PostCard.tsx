import Link from "next/link";
import { CalendarDays, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { PostMeta } from "@/lib/mdx";

interface PostCardProps {
  post: PostMeta;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="group overflow-hidden border-slate-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      {/* Cover image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-slate-800 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-20 text-6xl font-bold text-white">
          SF
        </div>
        <div className="absolute top-3 left-3">
          <Badge className="bg-blue-500 hover:bg-blue-600 text-white text-xs">
            {post.category}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {new Date(post.date).toLocaleDateString("en-IE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            {post.author}
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="text-sm font-medium text-blue-500 hover:text-blue-700 transition-colors"
        >
          Read more →
        </Link>
      </CardContent>
    </Card>
  );
}
