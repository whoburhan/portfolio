import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { createClient } from 'contentful';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';

const contentfulClient = createClient({
  space: 'tayfsw26zq65',
  accessToken: 'qKI9ChFzNCR3kNbR3D9sxUOlazmla-bpS1vJ5kReVHw',
});

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    contentfulClient.getEntries({ content_type: 'blogPost', 'fields.slug': slug })
      .then((response) => {
        if (response.items.length > 0) setPost(response.items[0]);
        else setError("Post not found.");
      })
      .catch((err) => {
        console.error("Contentful fetch error:", err);
        setError("Failed to load post. Check console for details.");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="text-center py-24"><div className="spinner mx-auto"></div></div>;
  if (error || !post) return <div className="text-center py-24 text-red-500">{error || "Post not found."}</div>;

  const { title, content, featuredImage, publicationDate } = post.fields;
  
  let richTextContent;
  try {
    richTextContent = content ? documentToHtmlString(content) : '';
  } catch (e) {
    console.error("Error rendering rich text:", e);
    richTextContent = "<p>Error displaying post content.</p>";
  }

  const imageUrl = featuredImage?.fields?.file?.url ? `https:${featuredImage.fields.file.url}` : '';
  const formattedDate = new Date(publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <article className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">{title}</h1>
          <div className="text-gray-500">
            <span>Published on <time dateTime={publicationDate}>{formattedDate}</time> by </span>
            <Link to="/" className="font-semibold text-indigo-600">Burhan Latief Dar</Link>
          </div>
        </header>
        <div className="prose lg:prose-xl max-w-none">
          {imageUrl && <img src={imageUrl} alt={title} className="rounded-lg shadow-lg mb-12" />}
          <div dangerouslySetInnerHTML={{ __html: richTextContent }} />
        </div>
      </div>
    </article>
  );
};
export default BlogPost;
