import { getAllPosts } from "@/lib/mdx";
import { PostCard } from "@/components/blog/PostCard";

export const metadata = {
  title: "Blog — SmartFactory",
  description: "News, insights and guides on smart manufacturing and Industry 4.0.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen pt-24">
      {/* Page header */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">
            Blog
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">
            Insights &amp; News
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl mx-auto">
            Practical guides and updates on smart manufacturing, Industry 4.0,
            and digital transformation.
          </p>
        </div>
      </section>

      {/* Post grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-center text-slate-500">No posts yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
