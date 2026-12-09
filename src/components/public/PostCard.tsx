import { ArrowRight, Clock } from "lucide-react";
import { categoryById, readingMinutes, type Post } from "@/content/blog";

export function PostCard({ post, showCategory = true }: { post: Post; showCategory?: boolean }) {
  return (
    <article className="card-surface group relative flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
      {showCategory && (
        <p className="text-[11px] font-bold uppercase tracking-wide text-teal">
          {categoryById(post.category).name}
        </p>
      )}
      <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-navy">
        <a href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-teal">
          {post.title}
        </a>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {post.description}
      </p>
      <p className="mt-auto flex items-center gap-3 pt-4 text-xs font-semibold text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {readingMinutes(post)} min de leitura
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-teal transition group-hover:gap-2">
          Ler <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </p>
    </article>
  );
}
