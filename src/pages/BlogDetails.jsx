import { useParams } from "react-router-dom";
import blogs from "../data/blogs";


export default function BlogDetails(){


const {id}=useParams();


const blog = blogs.find(
(item)=>item.id === Number(id)
);



return (

<div className="blog-detail">


<h1>
{blog.title}
</h1>


<div className="blog-meta">

<span>
{blog.category}
</span>

<span>
{blog.date}
</span>

<span>
{blog.author}
</span>


</div>



<p className="blog-content">

{blog.content}

</p>



</div>

)

}