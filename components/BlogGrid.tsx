'use client';

import { useAppear } from '@/hooks/useAppear';

export default function BlogGrid() {
  const post1 = useAppear(0);
  const post2 = useAppear(100);
  const post3 = useAppear(200);
  const post4 = useAppear(300);

  const posts = [
    {
      ref: post1.ref,
      isVisible: post1.isVisible,
      image: '/images/blog%20post%201.jpg',
      date: '3/11/19',
      title: 'Blog Post One'
    },
    {
      ref: post2.ref,
      isVisible: post2.isVisible,
      image: '/images/blog%20post%202.jpg',
      date: '3/11/19',
      title: 'Blog Post Two'
    },
    {
      ref: post3.ref,
      isVisible: post3.isVisible,
      image: '/images/blog%20post%203.jpg',
      date: '3/11/19',
      title: 'Blog Post Three'
    },
    {
      ref: post4.ref,
      isVisible: post4.isVisible,
      image: '/images/blog%20post%204.jpg',
      date: '3/11/19',
      title: 'Blog Post Four'
    }
  ];

  return (
    <section className="py-20 bg-[#EFE9E1]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {posts.map((post, index) => (
            <div
              key={index}
              ref={post.ref}
              className={`group cursor-pointer transition-all duration-700 ease-signature ${
                post.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className="overflow-hidden mb-6 transition-all duration-500 ease-signature">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500 ease-signature"
                />
              </div>
              
              <div className="space-y-3">
                <p className="text-sm text-[#3D4F3D] font-normal">{post.date}</p>
                <h3 className="text-3xl md:text-4xl font-normal text-[#3D4F3D] group-hover:opacity-70 transition-opacity duration-300">
                  {post.title}
                </h3>
                <a 
                  href="#" 
                  className="inline-block text-[#3D4F3D] font-normal underline hover:opacity-70 transition-opacity duration-300 active:scale-95 ease-bounce"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
