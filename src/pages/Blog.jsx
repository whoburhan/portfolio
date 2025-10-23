import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from 'contentful';

const contentfulClient = createClient({
  space: 'tayfsw26zq65',
  accessToken: 'qKI9ChFzNCR3kNbR3D9sxUOlazmla-bpS1vJ5kReVHw',
});

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    contentfulClient.getEntries({ content_type: 'blogPost' })
      .then((response) => {
        const sortedPosts = response.items.sort((a, b) => new Date(b.fields.publicationDate) - new Date(a.fields.publicationDate));
        setPosts(sortedPosts);
      })
      .catch((err) => {
        console.error("Contentful fetch error:", err);
        setError("Failed to load blog posts. Check console for details.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-24"><div className="spinner mx-auto"></div></div>;
  if (error) return <div className="text-center py-24 text-red-500">{error}</div>;

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="section-title-wrapper"><h2 className="section-title">My Blog</h2></div>
        <div className="max-w-4xl mx-auto space-y-12">
          {posts.length > 0 ? posts.map((post) => (
            <div key={post.sys.id} className="bg-gray-50 p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-center gap-8 transition-transform transform hover:scale-105">
              <img 
                src={post.fields.featuredImage?.fields?.file?.url ? `https:${post.fields.featuredImage.fields.file.url}` : 'https://placehold.co/600x400/6366F1/FFF?text=Image'} 
                alt={post.fields.title} 
                className="w-full md:w-1/3 h-48 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">
                  {new Date(post.fields.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <h3 className="text-2xl font-bold mb-3">{post.fields.title}</h3>
                <p className="text-gray-700 mb-4">
                    {post.fields.excerpt ? post.fields.excerpt : 'Summary not available...'}
                </p>
                <Link to={`/blog/${post.fields.slug}`} className="text-indigo-600 hover:text-indigo-800 font-semibold">
                  Read More <i className="fas fa-arrow-right ml-1"></i>
                </Link>
              </div>
            </div>
          )) : <p className="text-center">No posts found.</p>}
        </div>
      </div>
    </section>
  );
};
export default Blog;