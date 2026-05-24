import Link from "next/link";


const BlogsPage = () => {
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
    return (
        <div>
            <h2 className="text-3xl font-bold mb-4">Bogs</h2>
            {blogs.map(blog => 
                <div key={blog.id}>
                  <h3 className="text-4xl font-bold md-2">{blog.title}</h3>
                  <Link href={`/blogs/${blog.id}`}>Show Details</Link>
                </div>
            )}
        </div>
    );
};

export default BlogsPage;