import { Link, useLocation } from 'react-router-dom';
import {useSearchParams} from 'react-router-dom';
import {useState, useEffect} from "react";

export default function Posts() {
    const location = useLocation();
    const [postsList, setPostsList] = useState([]);

    const [searchParams] = useSearchParams();

    const filter = searchParams.get('filter');

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => setPostsList(data));
    }, []);

    return (
    <div>
        <h2>Feed</h2>
        <p>Filter: {filter}</p>

        <ul>
            {postsList.map((post) => (
                <li key={post.id}>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
    </div>
    );
}


