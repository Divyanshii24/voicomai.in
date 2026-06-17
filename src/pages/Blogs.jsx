import { Link } from "react-router-dom";
import blogs from "../data/blogs";


export default function Blogs(){


return (

<div className="blog-page">


<h1>
AI Insights & Blogs
</h1>


<div className="blogs-container">


{
blogs.map((blog)=>(


<div className="blog-card" key={blog.id}>


<span>
{blog.category}
</span>


<h2>
{blog.title}
</h2>


<p>
{blog.short}
</p>


<Link 
to={`/blogs/${blog.id}`}
className="read-btn"
>

Read Article →

</Link>


</div>


))
}


</div>


</div>

)

}