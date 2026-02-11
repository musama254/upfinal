import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import logoImage from "@assets/iiii-removebg-preview_1767771324733.png";
import {
  Moon,
  Sun,
  ArrowLeft,
  Plus,
  MessageSquare,
  Send,
  X,
  Clock,
  User,
  Trash2,
  Filter,
} from "lucide-react";

const CATEGORIES = [
  "general",
  "healthy-eating",
  "supplements",
  "meal-planning",
  "mindfulness",
  "self-care",
] as const;

type ForumPost = {
  id: string;
  user_id: string;
  username: string;
  title: string;
  content: string;
  category: string;
  created_at: string;
};

type ForumReply = {
  id: string;
  post_id: string;
  user_id: string;
  username: string;
  content: string;
  created_at: string;
};

const translations: Record<string, Record<string, string>> = {
  en: {
    forum: "Community Forum",
    createPost: "New Topic",
    title: "Title",
    content: "Content",
    category: "Category",
    submit: "Post",
    cancel: "Cancel",
    reply: "Reply",
    replies: "Replies",
    noReplies: "No replies yet. Be the first to respond!",
    noPosts: "No posts yet. Start the conversation!",
    backToForum: "Back to Forum",
    writeReply: "Write a reply...",
    postTitle: "Post title...",
    postContent: "Share your thoughts...",
    all: "All",
    general: "General",
    "healthy-eating": "Healthy Eating",
    supplements: "Supplements",
    "meal-planning": "Meal Planning",
    mindfulness: "Mindfulness",
    "self-care": "Self Care",
    loginToPost: "Log in to create a post",
    loginToReply: "Log in to reply",
    deletePost: "Delete",
    confirmDelete: "Are you sure you want to delete this post?",
    loading: "Loading...",
    filterBy: "Filter by category",
    postedBy: "by",
    sending: "Sending...",
  },
  es: {
    forum: "Foro Comunitario",
    createPost: "Nuevo Tema",
    title: "Título",
    content: "Contenido",
    category: "Categoría",
    submit: "Publicar",
    cancel: "Cancelar",
    reply: "Responder",
    replies: "Respuestas",
    noReplies: "Aún no hay respuestas. ¡Sé el primero en responder!",
    noPosts: "Aún no hay publicaciones. ¡Inicia la conversación!",
    backToForum: "Volver al Foro",
    writeReply: "Escribe una respuesta...",
    postTitle: "Título del tema...",
    postContent: "Comparte tus pensamientos...",
    all: "Todos",
    general: "General",
    "healthy-eating": "Alimentación Saludable",
    supplements: "Suplementos",
    "meal-planning": "Planificación de Comidas",
    mindfulness: "Atención Plena",
    "self-care": "Autocuidado",
    loginToPost: "Inicia sesión para crear un tema",
    loginToReply: "Inicia sesión para responder",
    deletePost: "Eliminar",
    confirmDelete: "¿Estás seguro de que quieres eliminar esta publicación?",
    loading: "Cargando...",
    filterBy: "Filtrar por categoría",
    postedBy: "por",
    sending: "Enviando...",
  },
  zh: {
    forum: "社区论坛",
    createPost: "新话题",
    title: "标题",
    content: "内容",
    category: "分类",
    submit: "发布",
    cancel: "取消",
    reply: "回复",
    replies: "回复",
    noReplies: "暂无回复。成为第一个回复的人！",
    noPosts: "暂无帖子。开始对话吧！",
    backToForum: "返回论坛",
    writeReply: "写下你的回复...",
    postTitle: "帖子标题...",
    postContent: "分享你的想法...",
    all: "全部",
    general: "综合",
    "healthy-eating": "健康饮食",
    supplements: "营养补充",
    "meal-planning": "膳食计划",
    mindfulness: "正念冥想",
    "self-care": "自我关爱",
    loginToPost: "登录后发帖",
    loginToReply: "登录后回复",
    deletePost: "删除",
    confirmDelete: "确定要删除这篇帖子吗？",
    loading: "加载中...",
    filterBy: "按分类筛选",
    postedBy: "作者",
    sending: "发送中...",
  },
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Forum() {
  const { user, isAuthenticated } = useAuth();
  const { theme, setTheme } = useTheme();
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [viewingPostId, setViewingPostId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState<string>("general");
  const [replyContent, setReplyContent] = useState("");

  const postsQueryKey = selectedCategory
    ? ["/api/forum/posts", `?category=${selectedCategory}`]
    : ["/api/forum/posts"];

  const { data: posts, isLoading: postsLoading } = useQuery<ForumPost[]>({
    queryKey: postsQueryKey,
    queryFn: async () => {
      const url = selectedCategory
        ? `/api/forum/posts?category=${selectedCategory}`
        : "/api/forum/posts";
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
      return res.json();
    },
  });

  const { data: postDetail, isLoading: postDetailLoading } = useQuery<{
    post: ForumPost;
    replies: ForumReply[];
  }>({
    queryKey: ["/api/forum/posts", viewingPostId],
    enabled: !!viewingPostId,
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: { title: string; content: string; category: string }) => {
      const res = await apiRequest("POST", "/api/forum/posts", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/posts"] });
      setShowCreateForm(false);
      setNewTitle("");
      setNewContent("");
      setNewCategory("general");
    },
  });

  const replyMutation = useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }) => {
      const res = await apiRequest("POST", `/api/forum/posts/${postId}/replies`, { content });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/posts", viewingPostId] });
      setReplyContent("");
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      await apiRequest("DELETE", `/api/forum/posts/${postId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/posts"] });
      setViewingPostId(null);
    },
  });

  const handleCreatePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    createPostMutation.mutate({
      title: newTitle.trim(),
      content: newContent.trim(),
      category: newCategory,
    });
  };

  const handleReply = () => {
    if (!replyContent.trim() || !viewingPostId) return;
    replyMutation.mutate({ postId: viewingPostId, content: replyContent.trim() });
  };

  const handleDeletePost = (postId: string) => {
    if (window.confirm(t.confirmDelete)) {
      deletePostMutation.mutate(postId);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2">
            <Link href="/">
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                <img
                  src={logoImage}
                  alt="Uplifterra Logo"
                  className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
                />
                <span className="text-lg sm:text-xl font-bold tracking-tight text-primary">
                  Uplifterra
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSelector />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {viewingPostId ? (
          <SinglePostView
            postDetail={postDetail}
            isLoading={postDetailLoading}
            t={t}
            user={user}
            isAuthenticated={isAuthenticated}
            replyContent={replyContent}
            setReplyContent={setReplyContent}
            handleReply={handleReply}
            replyPending={replyMutation.isPending}
            onBack={() => {
              setViewingPostId(null);
              setReplyContent("");
            }}
            onDelete={handleDeletePost}
            deletePending={deletePostMutation.isPending}
          />
        ) : (
          <>
            <div className="mb-8 sm:mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                    {t.forum}
                  </span>
                  <h1
                    className="text-2xl sm:text-4xl font-bold"
                    data-testid="text-forum-title"
                  >
                    {t.forum}
                  </h1>
                </div>
                {isAuthenticated ? (
                  <Button
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    className="gap-2"
                    data-testid="button-create-post"
                  >
                    {showCreateForm ? (
                      <X className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    {showCreateForm ? t.cancel : t.createPost}
                  </Button>
                ) : (
                  <Link href="/login">
                    <Button variant="outline" data-testid="button-login-to-post">
                      {t.loginToPost}
                    </Button>
                  </Link>
                )}
              </div>

              {showCreateForm && (
                <Card className="modern-card mb-6 overflow-visible">
                  <CardHeader>
                    <CardTitle>{t.createPost}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-1.5">
                        {t.title}
                      </label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder={t.postTitle}
                        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        data-testid="input-post-title"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-1.5">
                        {t.category}
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        data-testid="select-post-category"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {t[cat] || cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-1.5">
                        {t.content}
                      </label>
                      <textarea
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                        placeholder={t.postContent}
                        rows={4}
                        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        data-testid="input-post-content"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setShowCreateForm(false)}
                        data-testid="button-cancel-post"
                      >
                        {t.cancel}
                      </Button>
                      <Button
                        onClick={handleCreatePost}
                        disabled={
                          createPostMutation.isPending ||
                          !newTitle.trim() ||
                          !newContent.trim()
                        }
                        data-testid="button-submit-post"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {createPostMutation.isPending ? t.sending : t.submit}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <div className="icon-container w-8 h-8">
                  <Filter className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground mr-1">
                  {t.filterBy}:
                </span>
                <Button
                  variant={selectedCategory === "" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory("")}
                  data-testid="button-category-all"
                >
                  {t.all}
                </Button>
                {CATEGORIES.map((cat) => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat)}
                    data-testid={`button-category-${cat}`}
                  >
                    {t[cat] || cat}
                  </Button>
                ))}
              </div>
            </div>

            {postsLoading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : !posts || posts.length === 0 ? (
              <Card className="modern-card overflow-visible">
                <CardContent className="py-12 text-center">
                  <div className="icon-container w-14 h-14 mx-auto mb-4">
                    <MessageSquare className="h-7 w-7 text-primary" />
                  </div>
                  <p className="text-muted-foreground text-lg" data-testid="text-no-posts">
                    {t.noPosts}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => (
                  <Card
                    key={post.id}
                    className="modern-card hover-elevate cursor-pointer overflow-visible"
                    onClick={() => setViewingPostId(post.id)}
                    data-testid={`card-post-${post.id}`}
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <CardTitle className="text-base sm:text-lg leading-snug" data-testid={`text-post-title-${post.id}`}>
                            {post.title}
                          </CardTitle>
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium whitespace-nowrap">
                            {t[post.category] || post.category}
                          </span>
                        </div>
                        <CardDescription className="line-clamp-2 text-sm">
                          {post.content}
                        </CardDescription>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1 flex-wrap">
                          <span className="flex items-center gap-1" data-testid={`text-post-author-${post.id}`}>
                            <User className="h-3 w-3" />
                            {post.username}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.created_at ? formatDate(post.created_at) : ""}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function SinglePostView({
  postDetail,
  isLoading,
  t,
  user,
  isAuthenticated,
  replyContent,
  setReplyContent,
  handleReply,
  replyPending,
  onBack,
  onDelete,
  deletePending,
}: {
  postDetail: { post: ForumPost; replies: ForumReply[] } | undefined;
  isLoading: boolean;
  t: Record<string, string>;
  user: { id: string; username: string; email: string } | null | undefined;
  isAuthenticated: boolean;
  replyContent: string;
  setReplyContent: (v: string) => void;
  handleReply: () => void;
  replyPending: boolean;
  onBack: () => void;
  onDelete: (id: string) => void;
  deletePending: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!postDetail) return null;

  const { post, replies } = postDetail;

  return (
    <div>
      <Button
        variant="ghost"
        onClick={onBack}
        className="gap-2 mb-6"
        data-testid="button-back-to-forum"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.backToForum}
      </Button>

      <Card className="modern-card mb-6 overflow-visible">
        <CardHeader>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex-1 min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-2">
                {t[post.category] || post.category}
              </span>
              <CardTitle className="text-xl sm:text-2xl" data-testid={`text-post-title-${post.id}`}>
                {post.title}
              </CardTitle>
            </div>
            {user && user.id === post.user_id && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(post.id)}
                disabled={deletePending}
                data-testid="button-delete-post"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                {t.deletePost}
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-2 flex-wrap">
            <span className="flex items-center gap-1" data-testid={`text-post-author-${post.id}`}>
              <User className="h-3.5 w-3.5" />
              {t.postedBy} {post.username}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.created_at ? formatDate(post.created_at) : ""}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-foreground whitespace-pre-wrap leading-relaxed" data-testid="text-post-content">
            {post.content}
          </p>
        </CardContent>
      </Card>

      <div className="mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          {t.replies} ({replies.length})
        </h3>
      </div>

      {isAuthenticated ? (
        <Card className="modern-card mb-6 overflow-visible">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder={t.writeReply}
                rows={3}
                className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                data-testid="input-reply"
              />
              <Button
                onClick={handleReply}
                disabled={replyPending || !replyContent.trim()}
                size="icon"
                data-testid="button-submit-reply"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="modern-card mb-6 overflow-visible">
          <CardContent className="p-4 text-center">
            <Link href="/login">
              <Button variant="outline" data-testid="button-login-to-reply">
                {t.loginToReply}
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {replies.length === 0 ? (
        <p className="text-muted-foreground text-center py-8" data-testid="text-no-replies">
          {t.noReplies}
        </p>
      ) : (
        <div className="space-y-3">
          {replies.map((reply) => (
            <Card
              key={reply.id}
              className="modern-card overflow-visible"
              data-testid={`card-reply-${reply.id}`}
            >
              <CardContent className="p-4">
                <p className="text-foreground whitespace-pre-wrap text-sm mb-2">
                  {reply.content}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {reply.username}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {reply.created_at ? formatDate(reply.created_at) : ""}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
