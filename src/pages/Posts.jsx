import { Link, useLocation } from 'react-router-dom';

export default function Posts() {
    const location = useLocation();
    const postList = [
        { id: 1, title: "Barbie Dolls sales" },
        { id: 2, title: "Bratz Dolls sales" },
        { id: 3, title: "Ponies Dolls sales" },
];

    const isTopFilter = location.search ==='?filter=top';


    return (
    <div>
        <h2>Feed</h2>
        {isTopFilter && <p>Filter: top</p>}

        <ul>
            {postList.map((post) => (
                <li key={post.id}>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
    </div>
    );
}


