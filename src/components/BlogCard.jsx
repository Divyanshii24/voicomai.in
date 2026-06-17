export default function BlogCard({blog}){

return (

<div className="blog-card">


<span>
{blog.category}
</span>


<h2>
{blog.title}
</h2>


<p>
{blog.description}
</p>


<button>
Read More
</button>


</div>

)

}