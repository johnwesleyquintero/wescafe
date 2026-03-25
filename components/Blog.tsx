import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { X, Clock } from '../icons';

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section className="py-20 md:py-32 bg-stone-50 text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-black mb-2 tracking-tighter text-stone-900">
              BREW GUIDES
            </h2>
            <p className="text-stone-700 font-sans tracking-[0.2em] uppercase text-xs md:text-sm font-bold">
              Simple recipes for the home barista.
            </p>
          </div>
          <div className="h-[2px] w-24 md:w-32 bg-stone-50 mt-6 md:mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {BLOG_POSTS.map((post) => (
            <div 
              key={post.id} 
              className="group cursor-pointer border border-stone-900/10 hover:border-stone-900/30 transition-colors bg-stone-100 clip-cut overflow-hidden shadow-lg hover:shadow-xl"
              onClick={() => {
                setSelectedPost(post);
                document.body.style.overflow = 'hidden';
              }}
            >
              <div className="h-48 md:h-64 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] uppercase tracking-widest px-3 py-1 font-bold">
                  Recipe
                </div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 text-xs font-mono text-gray-500 mb-4 uppercase tracking-wider">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 mb-3 group-hover:text-stone-700 transition-colors">{post.title}</h3>
                <p className="text-gray-600 font-sans text-sm leading-relaxed mb-6">{post.excerpt}</p>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-900 border-b border-stone-900 pb-1 inline-block group-hover:pr-4 transition-all duration-300">Read Recipe &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-stone-100/90 backdrop-blur-sm transition-opacity" 
            onClick={() => {
              setSelectedPost(null);
              document.body.style.overflow = 'unset';
            }}
          ></div>
          <div className="relative w-full max-w-3xl bg-white border border-stone-900/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="h-2 bg-gradient-to-r from-stone-50 via-stone-200 to-stone-50"></div>
            
            <div className="p-4 md:p-6 border-b border-gray-100 flex justify-between items-start relative bg-white">
              <button 
                onClick={() => {
                  setSelectedPost(null);
                  document.body.style.overflow = 'unset';
                }} 
                className="absolute top-4 right-4 text-stone-500 hover:text-stone-900 transition-colors bg-gray-100 rounded-full p-1"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="pr-8">
                <span className="text-[10px] md:text-xs font-mono text-gray-500 uppercase tracking-widest mb-2 block">{selectedPost.date} • {selectedPost.readTime}</span>
                <h3 className="text-2xl md:text-4xl font-serif font-bold text-stone-900 leading-tight">{selectedPost.title}</h3>
              </div>
            </div>

            <div className="overflow-y-auto p-4 md:p-8 scrollbar-hide bg-stone-100">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-48 md:h-72 object-cover mb-8 shadow-md" />
              
              <p className="text-lg font-serif italic text-gray-700 mb-8 border-l-4 border-stone-900 pl-4">{selectedPost.excerpt}</p>

              {selectedPost.ingredients && (
                <div className="mb-8 bg-white p-6 shadow-sm border border-gray-100">
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-4 text-stone-900">Ingredients</h4>
                  <ul className="space-y-2">
                    {selectedPost.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 font-sans text-sm">
                        <span className="text-stone-900 mt-1">•</span> {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-4 text-stone-900">Instructions</h4>
                <div className="space-y-4">
                  {selectedPost.content.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold font-mono">
                        {idx + 1}
                      </div>
                      <p className="text-gray-700 font-sans text-sm leading-relaxed pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
