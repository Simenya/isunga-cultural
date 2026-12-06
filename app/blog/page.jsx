export const metadata = {
  title: "Blog",
  description: "The future blog for Isunga Cultural Community Tours.",
  alternates: { canonical: "/blog" },
  robots: { index: false, follow: true }
};

export default function BlogPage() {
  return (
    <section className="empty-blog-page" aria-labelledby="blog-title">
      <div className="container">
        <h1 id="blog-title">Blog</h1>
      </div>
    </section>
  );
}
