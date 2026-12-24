import { Badge } from "@/components/ui/badge";
import type { DbPost } from "@/hooks/usePosts";
import { normalizeTitle } from "@/lib/title";

type LegacyPost = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
};

type BlogCardPost = DbPost | LegacyPost;

interface BlogCardProps {
  post: BlogCardPost;
  onClick?: () => void;
}

const getPostDate = (post: BlogCardPost) => {
  if ("date" in post) return post.date;
  return (post.published_at ?? post.created_at).slice(0, 10);
};

// Data só com dia ("AAAA-MM-DD") é lida em UTC e cai no dia anterior no Brasil.
const formatPostDate = (post: BlogCardPost) =>
  new Date("date" in post ? `${post.date}T12:00:00` : post.published_at ?? post.created_at).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const BlogCard = ({ post, onClick }: BlogCardProps) => {
  return (
    <article
      className="group border border-border/50 rounded-2xl bg-card/50 p-6 hover:bg-card hover-lift flex flex-col h-full"
      aria-label={post.title}
    >
      <div className="flex items-center justify-between mb-3 gap-3">
        <Badge variant="secondary" className="text-xs font-normal px-2.5 py-1 rounded-lg">
          {post.category}
        </Badge>
        <time dateTime={getPostDate(post)} className="text-xs text-muted-foreground text-right">
          {formatPostDate(post)}
        </time>
      </div>

      <h3 className="text-base font-medium text-foreground mb-2 leading-snug normal-case group-hover:text-primary transition-colors">
        {normalizeTitle(post.title)}
      </h3>

      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>

      <div className="mt-auto pt-2 flex justify-center">
        <button
          onClick={onClick}
          className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground text-sm font-medium px-5 py-2.5 min-h-[44px] transition-all duration-200 hover:bg-primary/85 hover:shadow-md hover:shadow-primary/30 active:scale-[0.98] cursor-pointer"
        >
          Ler Artigo
        </button>
      </div>
    </article>
  );
};

export default BlogCard;

