import React, { createContext, useState } from 'react';

export const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([
    {
      id: '1',
      username: 'Informatics UPNVJ',
      caption: 'Selamat datang di demonstrasi upload media modular!',
      image: 'https://picsum.photos/800/500',
      location: 'FIK UPN "Veteran" Jakarta',
      totalLikes: 99
    }
  ]);

  const addPost = (newPost) => {
    setPosts((current) => [
      { id: Date.now().toString(), ...newPost },
      ...current
    ]);
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
}