import React from 'react';
const blogs = [
    {
        id: 1,
        title: "Getting Started with JavaScript",
        author: "John Doe",
        category: "Programming",
        publishedDate: "2026-05-20",
        tags: ["JavaScript", "Web Development", "Beginner"],
        content:
            "JavaScript is one of the most popular programming languages used for building interactive web applications."
    },
    {
        id: 2,
        title: "Top 10 Travel Destinations in 2026",
        author: "Sarah Khan",
        category: "Travel",
        publishedDate: "2026-04-15",
        tags: ["Travel", "Adventure", "Tourism"],
        content:
            "Explore the most beautiful and trending travel destinations around the world for your next vacation."
    },
    {
        id: 3,
        title: "Healthy Eating Habits for Busy People",
        author: "Emily Smith",
        category: "Health",
        publishedDate: "2026-03-10",
        tags: ["Health", "Nutrition", "Lifestyle"],
        content:
            "Maintaining healthy eating habits can improve your energy, productivity, and overall well-being."
    },
    {
        id: 4,
        title: "The Future of Artificial Intelligence",
        author: "Michael Lee",
        category: "Technology",
        publishedDate: "2026-02-28",
        tags: ["AI", "Technology", "Innovation"],
        content:
            "Artificial Intelligence continues to transform industries through automation, machine learning, and smart systems."
    }
];
const BlogDetailPage = async ({ params }) => {
    const { blogId } = await params;
    const blog = blogs.find(blog => blog.id === parseInt(blogId));
    console.log(blog);
    return (
        <div>
            <h4 className='text-3xl'>Blog details coming soon</h4>
            {blog && <div>
                  <h2 className='text-4xl font-bold mb-2'>{blog.title}</h2>
                  <p>{blog.content}</p>

            </div>}
        </div>
    );
};

export default BlogDetailPage;