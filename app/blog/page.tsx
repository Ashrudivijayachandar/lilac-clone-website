import Header from "@/components/Header";
import BlogHeader from "@/components/BlogHeader";
import BlogGrid from "@/components/BlogGrid";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

export default function BlogPage() {
  return (
    <main>
      <Header />
      <BlogHeader />
      <BlogGrid />
      <Subscribe />
      <Footer />
    </main>
  );
}
