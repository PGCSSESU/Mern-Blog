import CallToAction from '../components/CallToAction';
import PostCard from '../components/PostCard';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('/api/post/getPosts');
      const data = await res.json();
      setPosts(data.posts);
    };
    fetchPosts();
  }, []);

  return (
    <>
      <div className='max-w-6xl mx-auto p-3 flex flex-col gap-6 py-7'>
        {posts && posts.length > 0 && (
          <div className='flex flex-col gap-4'>
            <h2 className='text-2xl font-semibold text-center'>Recent Posts</h2>
            {/* Reduced gap between cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3'>
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
            <Link
              to={'/search'}
              className='text-lg text-teal-500 hover:underline text-center'
            >
              View all posts
            </Link>
          </div>
        )}
      </div>
      <div className='p-3 dark:bg-slate-700'><CallToAction /></div>
    </>
  );
}
