import Image from "next/image";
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
      {/* Cover image */}
      <div className="aspect-video relative overflow-hidden bg-slate-800">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${post.coverImage}`}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 z-10">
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
