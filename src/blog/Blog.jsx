

import React from 'react'
import PageHeader from '../components/PageHeader'

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Fashion Trends for Winter 2025",
    desc: "Stay stylish this season with cozy jackets, high boots, and elegant scarves. Discover what’s trending in fashion this winter.",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    date: "Nov 2, 2025",
    category: "Fashion"
  },
  {
    id: 2,
    title: "How to Choose the Perfect Smartphone",
    desc: "Confused about which phone to buy? Here's a guide to help you pick the right smartphone based on your needs and budget.",
    img: "https://images.ctfassets.net/wcfotm6rrl7u/2sDJE99xaUTEDxrkiopmtK/a904ab61ba56ccee349cf4f95c1eef40/HMD_Smartphones-Catalogue-OG_Image.jpg",
    date: "Oct 28, 2025",
    category: "Electronics"
  },
  {
    id: 3,
    title: "Best Online Deals for Festive Season",
    desc: "Find the best discounts and offers on clothing, gadgets, and home decor this festive season only on ShopCart!",
    img: "https://travelogueofkuntala.com/wp-content/uploads/2022/10/decor.jpg",
    date: "Oct 20, 2025",
    category: "Offers"
  },
  {
    id: 4,
    title: "Top Rated Beauty Products You Must Try",
    desc: "We tested dozens of new beauty products — here are the ones that actually work and are worth your money.",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
    date: "Oct 12, 2025",
    category: "Beauty"
  },
]

const Blog = () => {
  return (
    <div className="blog-page">
      <PageHeader title="ShopCart Blog" subtitle="Latest Shopping News & Tips" />

      <section className="container blog-section">
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <img src={post.img} alt={post.title} className="blog-img" />
              <div className="blog-content">
                <span className="blog-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.desc}</p>
                <small>{post.date}</small>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Blog
